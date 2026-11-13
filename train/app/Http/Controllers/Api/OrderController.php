<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Order;

class OrderController extends Controller
{
    //
    public function index(Request $request){
$orders=Order::where('user_id',$request->user()->id)
->latest()
->get();
return response()->json($orders);
    }
    public function show(Request $request,$id){
        $order=Order::where('user_id',$request->user()->id)
        ->with('items.product')
        ->findOrFail($id);
        return response()->json($order);
    }
    
}
