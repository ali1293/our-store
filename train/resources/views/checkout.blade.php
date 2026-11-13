<x-layouts.app title="checkout">

<section class="checkout">

    <h1>Checkout</h1>

    <h2>Order Summary</h2>

    @foreach ($cart as $id => $item)

        <div class="checkout-item">

            <p>Product: {{ $item['name'] }}</p>
            <p>Price: ${{ $item['price'] }}</p>
            <p>Quantity: {{ $item['quantity'] }}</p>

        </div>

        <hr>

    @endforeach

    <h2 class="checkout-total">
        Total: ${{ $total }}
    </h2>

    <form method="POST" action="{{ route('checkout.store') }}">
        @csrf

        <button type="submit">
            Place Order
        </button>
    </form>

</section>

</x-layouts.app>
