<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('learning_items', function (Blueprint $table) {
            $table->text('quiz')->nullable()->after('body');
        });
    }

    public function down(): void
    {
        Schema::table('learning_items', function (Blueprint $table) {
            $table->dropColumn('quiz');
        });
    }
};
