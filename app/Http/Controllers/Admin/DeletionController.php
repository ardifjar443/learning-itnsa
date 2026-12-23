<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Classroom;
use App\Models\LearningItem;
use App\Models\Module;
use App\Models\Submission;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

// Hapus permanen, khusus admin. Data yang sudah punya kiriman atau nilai ditolak: nonaktifkan saja.
class DeletionController extends Controller
{
    public function user(Request $request, User $user): RedirectResponse
    {
        $this->refuse($user->is($request->user()), 'Akun yang sedang dipakai tidak bisa dihapus.');
        $this->refuse(Submission::where('user_id', $user->id)->orWhere('graded_by', $user->id)->exists(),
            'Akun ini sudah punya kiriman atau pernah memberi nilai, jadi tidak bisa dihapus.');

        DB::transaction(function () use ($user) {
            DB::table('classroom_student')->where('user_id', $user->id)->delete();
            $user->delete();
        });

        return back()->with('success', 'Akun dihapus.');
    }

    public function classroom(Classroom $classroom): RedirectResponse
    {
        $this->refuse($classroom->submissions()->exists(),
            'Kelas ini sudah punya kiriman. Nonaktifkan saja agar nilainya tetap ada.');

        DB::transaction(function () use ($classroom) {
            $classroom->students()->detach();
            $classroom->delete();
        });

        return back()->with('success', 'Kelas dihapus.');
    }

    public function module(Module $module): RedirectResponse
    {
        $this->refuse(DB::table('classroom_module')->where('module_id', $module->id)->exists(),
            'Modul ini masih dipakai kelas. Lepaskan dulu dari kelasnya.');
        $this->refuse($module->learningItems()->exists(),
            'Modul ini masih berisi materi atau latihan. Hapus isinya dulu.');
        $module->delete();

        return back()->with('success', 'Modul dihapus.');
    }

    public function item(LearningItem $item): RedirectResponse
    {
        $this->refuse(Submission::where('learning_item_id', $item->id)->exists(),
            'Latihan ini sudah punya kiriman. Hilangkan centang Terbit untuk menyembunyikannya.');
        $item->delete();

        return to_route('modules.show', $item->module_id)->with('success', 'Materi dihapus.');
    }

    private function refuse(bool $blocked, string $message): void
    {
        if ($blocked) {
            throw ValidationException::withMessages(['delete' => $message]);
        }
    }
}
