<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('grade_histories', function (Blueprint $table) {
            $table->id();
            $table->foreignId('submission_id')->constrained()->cascadeOnDelete();
            $table->foreignId('user_id')->nullable()->constrained()->nullOnDelete();
            $table->string('action', 20);
            $table->unsignedTinyInteger('score')->nullable();
            $table->text('feedback')->nullable();
            $table->dateTime('created_at');
        });

        // Nilai yang sudah ada dicatat sebagai titik awal, agar tidak hilang saat diubah.
        DB::table('grade_histories')->insertUsing(
            ['submission_id', 'user_id', 'action', 'score', 'feedback', 'created_at'],
            DB::table('submissions')->whereNotNull('graded_at')
                ->selectRaw("id, graded_by, 'graded', score, feedback, graded_at"),
        );
    }

    public function down(): void
    {
        Schema::dropIfExists('grade_histories');
    }
};
