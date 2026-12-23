<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('modules', function (Blueprint $table) {
            $table->id();
            $table->foreignId('competition_id')->constrained()->restrictOnDelete();
            $table->string('slug', 100);
            $table->string('title');
            $table->string('short_title');
            $table->string('difficulty', 50);
            $table->text('summary')->nullable();
            $table->text('syllabus')->nullable();
            $table->unsignedInteger('sort_order')->default(0);
            $table->timestamps();
            $table->unique(['competition_id', 'slug']);
        });

        Schema::create('learning_items', function (Blueprint $table) {
            $table->id();
            $table->foreignId('module_id')->constrained()->restrictOnDelete();
            $table->string('type', 10);
            $table->string('slug', 150);
            $table->string('title');
            $table->string('month', 7)->nullable();
            $table->unsignedInteger('sort_order')->default(999);
            $table->string('difficulty', 50);
            $table->string('duration', 50);
            $table->text('prerequisites')->nullable();
            $table->text('tools')->nullable();
            $table->text('summary')->nullable();
            $table->mediumText('body');
            $table->boolean('is_published')->default(true);
            $table->timestamps();
            $table->unique(['module_id', 'type', 'slug']);
        });

        Schema::create('classroom_module', function (Blueprint $table) {
            $table->foreignId('classroom_id')->constrained()->cascadeOnDelete();
            $table->foreignId('module_id')->constrained()->restrictOnDelete();
            $table->primary(['classroom_id', 'module_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('classroom_module');
        Schema::dropIfExists('learning_items');
        Schema::dropIfExists('modules');
    }
};
