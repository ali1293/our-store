<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Product;

class CartController extends Controller
{
    //
    public function index(){
        $cart=session()->get('cart',[]);
         
            $total=0;
            foreach($cart as $item){
                $total+=$item['price'] * $item['quantity'];
            }
            return view('cart',compact('cart','total'));
    }

public function add($id)
{
    $product = Product::findOrFail($id);

    $cart = session()->get('cart', []);

    $currentQuantity = $cart[$id]['quantity'] ?? 0;

    if ($currentQuantity >= $product->stock) {
        return redirect()->route('cart')
            ->with('error', 'Not enough stock available.');
    }

    $cart[$id] = [
        'name' => $product->name,
        'price' => $product->price,
        'quantity' => $currentQuantity + 1,
    ];

    session()->put('cart', $cart);


    return redirect()->route('cart');
}

    public function remove($id){
        $cart=session()->get('cart',[]);
        if(isset($cart[$id])){
            unset($cart[$id]);
        }
        session()->put('cart',$cart);
        return redirect()->route('cart');

    }
 public function update(Request $request, $id)
{
    $request->validate([
        'quantity' => 'required|integer|min:1',
    ]);

    $product = Product::findOrFail($id);

    if ($request->quantity > $product->stock) {
        return redirect()->route('cart')
            ->with('error', 'Not enough stock available.');
    }

    $cart = session()->get('cart', []);

    if (isset($cart[$id])) {
        $cart[$id]['quantity'] = $request->quantity;
    }

    session()->put('cart', $cart);

    return redirect()->route('cart');
}

    public function clear(){
        session()->forget('cart');
        return redirect()->route('cart');
    }
}
