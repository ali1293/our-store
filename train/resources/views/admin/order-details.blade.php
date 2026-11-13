<x-layouts.app title="Order Details">

<section class="order-details">

    <h1>Order #{{ $order->id }}</h1>


    <div class="order-customer">

        <h2>Customer</h2>

        <p>Name: {{ $order->user->name }}</p>
        <p>Email: {{ $order->user->email }}</p>

    </div>


    <div class="order-information">

        <h2>Order Information</h2>

        <p>Status: {{ $order->status }}</p>

        <p>Date: {{ $order->created_at }}</p>

    </div>


    <div class="order-status">

        <h2>Update Status</h2>

        <form method="POST" action="{{ route('admin.order-status', $order->id) }}">

            @csrf

            @method('PUT')

            <select name="status">

                <option value="pending" {{ $order->status === 'pending' ? 'selected' : '' }}>
                    Pending
                </option>

                <option value="processing" {{ $order->status === 'processing' ? 'selected' : '' }}>
                    Processing
                </option>

                <option value="shipped" {{ $order->status === 'shipped' ? 'selected' : '' }}>
                    Shipped
                </option>

                <option value="completed" {{ $order->status === 'completed' ? 'selected' : '' }}>
                    Completed
                </option>

                <option value="cancelled" {{ $order->status === 'cancelled' ? 'selected' : '' }}>
                    Cancelled
                </option>

            </select>

            <button type="submit">
                Update Status
            </button>

        </form>

    </div>


    <div class="order-products">

        <h2>Products</h2>

        @foreach ($order->items as $item)

            <div class="order-product">

                <h3>{{ $item->product->name }}</h3>

                <p>Price: ${{ $item->price }}</p>

                <p>Quantity: {{ $item->quantity }}</p>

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
