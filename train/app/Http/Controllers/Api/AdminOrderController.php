<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Order;

class AdminOrderController extends Controller
{
    //
    public function index(){
        $orders=Order::with('user:id,name,email')
        ->latest()
        ->get();

        return response()->json($orders);
    }
    public function show($id){
        $order=Order::with([
            'user:id,name,email',
            'items.product',

        ])->findOrFail($id);
        return response()->json($order);
    }
    public function updateStatus(Request $request,$id){
        $validated=$request->validate([
            'status'=>'required|in:pending,processing,completed',
        ]);
        $order=Order::findOrFail($id);
        $order->update([
            'status'=>$validated['status'],

            ]);
    return response()->json([
        'message'=>'Order status updated successfully',
        'order'=>$order,
    ]);
            }

}
