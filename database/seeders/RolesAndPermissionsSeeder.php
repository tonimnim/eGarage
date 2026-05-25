<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;
use Spatie\Permission\PermissionRegistrar;

class RolesAndPermissionsSeeder extends Seeder
{
    /**
     * Seed roles and permissions.
     */
    public function run(): void
    {
        // Reset cached roles and permissions
        app()[PermissionRegistrar::class]->forgetCachedPermissions();

        // Define permissions grouped by feature
        $permissions = [
            // User management
            'manage-users',
            'view-users',

            // Mechanic features
            'manage-mech-profile',
            'accept-jobs',
            'view-job-requests',
            'update-availability',

            // Owner features
            'manage-own-vehicles',
            'request-service',
            'leave-review',

            // Garage features
            'manage-garage',
            'manage-staff',

            // Admin features
            'manage-roles',
            'manage-permissions',
            'verify-mechanics',
            'view-reports',
            'manage-platform',
        ];

        // Create permissions
        foreach ($permissions as $permission) {
            Permission::firstOrCreate(['name' => $permission]);
        }

        // Create roles and assign permissions
        $admin = Role::firstOrCreate(['name' => 'admin']);
        $admin->syncPermissions($permissions);

        $owner = Role::firstOrCreate(['name' => 'owner']);
        $owner->syncPermissions([
            'manage-own-vehicles',
            'request-service',
            'leave-review',
        ]);

        $mech = Role::firstOrCreate(['name' => 'mech']);
        $mech->syncPermissions([
            'manage-mech-profile',
            'accept-jobs',
            'view-job-requests',
            'update-availability',
            'manage-garage',
            'manage-staff',
        ]);
    }
}
