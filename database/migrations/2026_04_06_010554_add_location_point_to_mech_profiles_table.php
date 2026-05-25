<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        DB::statement('CREATE EXTENSION IF NOT EXISTS postgis');

        DB::statement('ALTER TABLE mech_profiles ADD COLUMN location geography(Point, 4326)');

        DB::statement('CREATE INDEX mech_profiles_location_gist ON mech_profiles USING GIST (location)');

        Schema::table('mech_profiles', function (Blueprint $table) {
            $table->boolean('is_online')->default(false)->after('is_available');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        DB::statement('DROP INDEX IF EXISTS mech_profiles_location_gist');

        Schema::table('mech_profiles', function (Blueprint $table) {
            $table->dropColumn(['location', 'is_online']);
        });
    }
};
