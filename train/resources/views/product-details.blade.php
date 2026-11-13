<x-layouts.app>
<section class="product-details">
    <h1>{{ $product->name }}</h1>
    <p>{{ $product->description }}</p>
    <p>Price:${{ $product->price }}</p>
    <p>Stock:{{ $product->stock }}</p>
      <form method="POST" action="{{ route('cart.add', $product->id) }}">
        @csrf
        <button type="submit">Add To Cart</button> </form>
</section>

</x-layouts.app>

