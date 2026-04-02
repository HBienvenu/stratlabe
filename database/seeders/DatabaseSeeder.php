<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    public function run(): void
    {
        // Enregistrement du super admin
        DB::table('users')->insert([
            ['name' => 'SuperAdmin', 'email' => 'bienvenuhounye05@gmail.com', 'password' => Hash::make('123456'), 'userCreated_id' => 1, 'created_at' => now()],
            ['name' => 'Admin', 'email' => 'bienvenuhounye06@gmail.com', 'password' => Hash::make('123456'), 'userCreated_id' => 1, 'created_at' => now()],
        ]);

        // Creation de roles de base
        $roles = ['super_admin', 'admin', 'administrateur_site', 'comptable', 'collecteur', 'client'];
        foreach ($roles as $role) {
            DB::table('roles')->insert([
                'name' => $role,
                'userCreated_id' => 1,
                'created_at' => now(),
            ]);
        }

        // Creation du site principal
        DB::table('sites')->insert([
            'name' => 'Site Principal',
            'localisation' => 'Abomey Calavi',
            'telephone' => '2290197979797',
            'email' => 'site@gmail.com',
            'active' => true,
            'description' => '',
            'userCreated_id' => 1
        ]);

        // Affecter le site au super admin et a l'admin
        DB::table('site_user')->insert([
            ['site_id' => 1, 'user_id' => 1],
            ['site_id' => 1, 'user_id' => 2]
        ]);
    }
}
