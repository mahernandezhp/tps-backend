<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->unsignedInteger('ps_id_employee')->nullable()->after('id');
            $table->unsignedInteger('ps_id_profile')->nullable()->after('ps_id_employee');
            $table->unsignedInteger('ps_id_lang')->nullable()->after('ps_id_profile');
            $table->string('ps_lastname', 32)->nullable()->after('ps_id_lang');
            $table->string('ps_firstname', 32)->nullable()->after('ps_lastname');
            $table->date('ps_stats_date_from')->nullable()->after('ps_firstname');
            $table->date('ps_stats_date_to')->nullable()->after('ps_stats_date_from');
            $table->string('ps_bo_color', 32)->nullable()->after('ps_stats_date_to');
            $table->string('ps_bo_theme', 32)->nullable()->after('ps_bo_color');
            $table->enum('ps_bo_uimode', ['hover', 'click'])->nullable()->after('ps_bo_theme');
            $table->boolean('ps_active')->default(false)->after('ps_bo_uimode');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn([
                'ps_id_employee',
                'ps_id_profile',
                'ps_id_lang',
                'ps_lastname',
                'ps_firstname',
                'ps_stats_date_from',
                'ps_stats_date_to',
                'ps_bo_color',
                'ps_bo_theme',
                'ps_bo_uimode',
                'ps_active',
            ]);
        });
    }
};
