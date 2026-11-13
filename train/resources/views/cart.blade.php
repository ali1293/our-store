<x-layouts.app title="Shopping-cart">
    <section class="cart">
      <h1>Shopping Cart</h1>

@if (session('error'))
    <p>{{ session('error') }}</p>
@endif

@if ($errors->any())
    <div class="error-message">
        @foreach ($errors->all() as $error)
            <p>{{ $error }}</p>
        @endforeach
    </div>
@endif

@if (count($cart) > 0)

            @foreach ($cart as $id => $item)

                <div class="cart-item">

                    <h2>{{ $item['name'] }}</h2>

                    <p>Price: ${{ $item['price'] }}</p>

                    <p>Quantity: {{ $item['quantity'] }}</p>

                    <p>
                        Subtotal:
                        ${{ $item['price'] * $item['quantity'] }}
                    </p>

                    <form method="POST" action="{{ route('cart.update', $id) }}">
                        @csrf

                        <input
                            type="number"
                            name="quantity"
                            value="{{ $item['quantity'] }}"
                            min="1"
                        >

                        <button type="submit">Update</button>
                    </form>

                    <form method="POST" action="{{ route('cart.remove', $id) }}">
                        @csrf
                        @method('DELETE')

                        <button type="submit">Remove</button>
                    </form>

                </div>

            @endforeach

            <h2>Total: ${{ $total }}</h2>

            <a href="{{ route('checkout') }}">Checkout</a>

            <form method="POST" action="{{ route('cart.clear') }}">
                @csrf

                <button type="submit">Clear Cart</button>
            </form>

        @else

            <p>Your cart is already empty!</p>

        @endif

    </section>
</x-layouts.app>
