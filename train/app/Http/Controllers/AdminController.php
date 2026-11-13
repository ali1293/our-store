<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class AdminController extends Controller
{
    //
    public function index(){
        return view('admin.dashboard');
    }
    public function products(){
        $products=\App\Models\Product::latest()->get();
        return view('admin.products',compact('products'));
    }
    public function orders(){
        $orders=\App\Models\Order::latest()->get();
        return view('admin.orders',compact('orders'));
        }
        public function orderDetails($id)
{
    $order = \App\Models\Order::with('user', 'items.product')
        ->findOrFail($id);

    return view('admin.order-details', compact('order'));
}
public function updateOrderStatus(Request $request,$id){
    $request->validate([
        'status'=>'required|in:pending,processing,shipped,completed,cancelled',
    ]);
    $order=\App\Models\Order::findOrFail($id);
    $order->status=$request->status;
    $order->save();

return redirect()->route('admin.order-details',$order->id)->with('success','Order status updated successfully ');

}
public function users(){
    $users=\App\Models\User::latest()->get();

return view('admin.users',compact('users'));
}

public function userDetails($id){
    $user=\App\Models\User::with('orders')->findOrFail($id);
    return view('admin.user-details',compact('user'));
}
public function updateUserRole(Request $request, $id)
{
   
    $request->validate([
        'is_admin' => 'required|boolean',
    ]);

    $user = \App\Models\User::findOrFail($id);
     if ($user->id === auth()->id() && $request->is_admin == 0) {
        return back()->with('error', 'You cannot remove your own admin access.');
    }

    $user->is_admin = $request->is_admin;
    $user->save();

    return redirect()
        ->route('admin.user-details', $user->id)
        ->with('success', 'User role updated successfully.');
}

}
