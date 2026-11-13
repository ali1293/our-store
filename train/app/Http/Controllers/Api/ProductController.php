<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;


class ProductController extends Controller
{
    public function index()
    {
        $products = Product::all();

        return response()->json($products);
    }

    public function show($id)
    {
        $product = Product::findOrFail($id);

        return response()->json($product);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'required|string',
            'price' => 'required|numeric|min:0',
            'stock' => 'required|integer|min:0',
            'image' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',
        ]);

        unset($validated['image']);

        if ($request->hasFile('image')) {
            $validated['image'] = $request
                ->file('image')
                ->store('products', 'public');
        }

        $product = Product::create($validated);

        return response()->json([
            'message' => 'Product created successfully.',
            'product' => $product,
        ], 201);
    }
public function update(Request $request, $id)
{
    $product = Product::findOrFail($id);

    $validated = $request->validate([
        'name' => 'required|string|max:255',
        'description' => 'required|string',
        'price' => 'required|numeric|min:0',
        'stock' => 'required|integer|min:0',
        'image' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',
    ]);

    unset($validated['image']);

    $oldImage = $product->image;

    if ($request->hasFile('image')) {
        $validated['image'] = $request
            ->file('image')
            ->store('products', 'public');
    }

    $product->update($validated);

    if ($request->hasFile('image') && $oldImage) {
        Storage::disk('public')->delete($oldImage);
    }

    return response()->json([
        'message' => 'Product updated successfully.',
        'product' => $product,
    ]);
}

  public function destroy($id)
{
    $product = Product::findOrFail($id);

    $image = $product->image;

    $product->delete();

    if ($image) {
        Storage::disk('public')->delete($image);
    }

    return response()->json([
        'message' => 'Product deleted successfully.',
    ]);
}
}

