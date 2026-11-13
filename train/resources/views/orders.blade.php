<x-layouts.app title="My Orders">

<section class="orders">

    <h1>My Orders</h1>

    @if($orders->count() > 0)

        @foreach($orders as $order)

            <div class="order-card">

                <h2>
                    <a href="{{ route('orders.show', $order->id) }}">
                        Order #{{ $order->id }}
                    </a>
                </h2>

                <p>Total: ${{ $order->total }}</p>

                <p>Status: {{ $order->status }}</p>

                <p>Date: {{ $order->created_at }}</p>

            </div>

        @endforeach

    @else

        <p class="empty-orders">
            You don't have any orders yet!
        </p>

    @endif

</section>

</x-layouts.app>
