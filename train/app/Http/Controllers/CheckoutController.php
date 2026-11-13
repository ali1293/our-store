<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;

class CheckoutController extends Controller
{
    public function index()
    {
         $cart = session()->get('cart', []);

    if (empty($cart)) {
        return redirect()->route('cart');
    }
        $total = 0;

        foreach ($cart as $item) {
            $total += $item['price'] * $item['quantity'];
        }

        return view('checkout', compact('cart', 'total'));
    }

    public function store(Request $request)
    {
        $cart = session()->get('cart', []);

        if (empty($cart)) {
            return redirect()->route('cart');
        }
        foreach($cart as $id=>$item){
            $product=Product::find($id);
            if(!$product || $product->stock<$item['quantity']){
                return redirect()->route('cart')->with('error','Not enough stock available for '.($product->name??'this product'));
            }
        }

        $total = 0;

        foreach ($cart as $item) {
            $total += $item['price'] * $item['quantity'];
        }

        $order = Order::create([
            'user_id' => auth()->id(),
            'total' => $total,
            'status' => 'pending',
        ]);

        foreach ($cart as $id => $item) {
            OrderItem::create([
                'order_id' => $order->id,
                'product_id' => $id,
                'quantity' => $item['quantity'],
                'price' => $item['price'],
            ]);
            $product=Product::find($id);
            if($product){
                $product->decrement('stock',$item['quantity']);
            }
        }
session()->forget('cart');

return redirect()->route('orders.show', $order->id)
    ->with('success', 'Order placed successfully!');
    }
}
