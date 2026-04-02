<?php

namespace App\Http\Controllers\Home;

use App\Http\Controllers\Controller;
use Inertia\Inertia;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

class HomeController extends Controller
{
    public function index()
    {
        return Inertia::render('Site/Home');
    }

    public function login()
    {
        // User::create([
        //     'name' => 'Bienvenu',
        //     'email' => 'bienvenuhounye05@gmail.com',
        //     'password' => Hash::make('123456')
        // ]);
        return Inertia::render('Site/Login');
    }
}
