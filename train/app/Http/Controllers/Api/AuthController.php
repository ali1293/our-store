<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

class AuthController extends Controller
{
    public function login(Request $request){
        $validated=$request->validate([
            'email'=>'required|email',
            'password'=>'required|string'
        ]);
        $user=User::where('email',$validated['email'])->first();
        if (!$user ||!Hash::check($validated['password'],$user->password))
            {
                return response()->json([
                    'message'=>'The email or password is incorrect.'
                ],401);
            }
            $token=$user->createToken('api-login')->plainTextToken;
            return response()->json([
                'message'=>'Login Sucessfull.',
                'token'=>$token,
                'user'=>$user,
            ]);
    }
    public function logout(Request $request){
        $request->user()->currentAccessToken()->delete();
        return response()->json([
            'message'=>'Logged out successfully',
        ]);
    }
    public function register(Request $request){
        $validated=$request->validate([
            'name'=>'required|string|max:255',
            'email'=>'required|email|max:255|unique:users,email',
            'password'=>'required|string|min:8|confirmed',
        ]);
        $user=User::create([
            'name'=>$validated['name'],
            'email'=>$validated['email'],
            'password'=>Hash::make($validated['password']),
             'is_admin'=>false,
        ]);
        return response()->json([
            'message'=>'Account created successfully.',
            'user'=>$user,
        ],201);
    }

}
