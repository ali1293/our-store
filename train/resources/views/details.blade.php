
<x-layouts.app title="Order Details">

<section class="order-details">

    @if (session('success'))
        <p class="admin-message success-message">
            {{ session('success') }}
        </p>
    @endif

    <h1>Order #{{ $order->id }}</h1>

    <div class="order-information">

        <h2>Order Information</h2>

        <p>
            Status: {{ $order->status }}
        </p>

        <p>
            Date: {{ $order->created_at }}
        </p>

    </div>

    <div class="order-products">

        <h2>Products</h2>

        @foreach ($order->items as $item)

            <div class="order-product">

                <h3>{{ $item->product->name }}</h3>

                <p>
                    Price: ${{ $item->price }}
                </p>

                <p>
                    Quantity: {{ $item->quantity }}
                </p>

                <p>
                    Subtotal:
                    ${{ $item->price * $item->quantity }}
                </p>

            </div>

        @endforeach

    </div>

    <h2 class="order-total">
        Total: ${{ $order->total }}
    </h2>

</section>

</x-layouts.app>
