<?php

namespace Tests\Feature;

use App\Enums\UserRole;
use App\Models\Classroom;
use App\Models\Competition;
use App\Models\User;
use Illuminate\Database\QueryException;
use Illuminate\Database\UniqueConstraintViolationException;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ClassroomTest extends TestCase
{
    use RefreshDatabase;

    private function userWith(UserRole $role): User
    {
        $user = User::factory()->create();
        $user->roleAssignments()->create(['role' => $role]);

        return $user;
    }

    private function classroom(string $name = 'A'): Classroom
    {
        $competition = Competition::firstOrCreate(['slug' => 'itnsa'], ['name' => 'ITNSA', 'is_active' => true]);

        return Classroom::create(['competition_id' => $competition->id, 'name' => $name, 'period' => '2027']);
    }

    public function test_kelas_dengan_nama_dan_periode_sama_ditolak(): void
    {
        $this->classroom();

        $this->expectException(UniqueConstraintViolationException::class);
        $this->classroom();
    }

    public function test_siswa_tidak_bisa_didaftarkan_dua_kali(): void
    {
        $classroom = $this->classroom();
        $student = $this->userWith(UserRole::Student);
        $classroom->students()->attach($student);

        $this->expectException(UniqueConstraintViolationException::class);
        $classroom->students()->attach($student);
    }

    public function test_akun_dengan_riwayat_kelas_tidak_bisa_dihapus(): void
    {
        $student = $this->userWith(UserRole::Student);
        $this->classroom()->students()->attach($student);

        $this->expectException(QueryException::class);
        $student->delete();
    }

    public function test_hanya_admin_membuat_dan_mengubah_kelas(): void
    {
        $classroom = $this->classroom();
        $instructor = $this->userWith(UserRole::Instructor);
        $classroom->instructors()->attach($instructor);

        $admin = $this->userWith(UserRole::Admin);
        $this->assertTrue($admin->can('create', Classroom::class));
        $this->assertTrue($admin->can('update', $classroom));
        $this->assertTrue($admin->can('manageStudents', $classroom));
        $this->assertFalse($instructor->can('create', Classroom::class));
        $this->assertFalse($instructor->can('update', $classroom));
    }

    public function test_instruktur_hanya_mengelola_kelasnya(): void
    {
        $mine = $this->classroom('A');
        $other = $this->classroom('B');
        $instructor = $this->userWith(UserRole::Instructor);
        $mine->instructors()->attach($instructor);

        $this->assertTrue($instructor->can('manageStudents', $mine));
        $this->assertTrue($instructor->can('view', $mine));
        $this->assertFalse($instructor->can('manageStudents', $other));
        $this->assertFalse($instructor->can('view', $other));

        // Penugasan tanpa peran instruktur tidak memberi akses.
        $instructor->roleAssignments()->delete();
        $this->assertFalse($instructor->fresh()->can('manageStudents', $mine));
    }

    public function test_siswa_hanya_melihat_jika_semuanya_aktif(): void
    {
        $classroom = $this->classroom();
        $student = $this->userWith(UserRole::Student);
        $this->assertFalse($student->can('view', $classroom));

        $classroom->students()->attach($student);
        $this->assertTrue($student->can('view', $classroom));
        $this->assertFalse($student->can('manageStudents', $classroom));

        $classroom->students()->updateExistingPivot($student->id, ['status' => 'inactive']);
        $this->assertFalse($student->can('view', $classroom));
        $classroom->students()->updateExistingPivot($student->id, ['status' => 'active']);

        $classroom->update(['is_active' => false]);
        $this->assertFalse($student->can('view', $classroom));
        $classroom->update(['is_active' => true]);

        $classroom->competition->update(['is_active' => false]);
        $this->assertFalse($student->can('view', $classroom->fresh()));
    }
}
