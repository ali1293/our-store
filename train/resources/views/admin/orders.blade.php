
<x-layouts.app title="Manage Orders">

<section class="admin-orders">

    <h1>Manage Orders</h1>

    @if ($orders->count() > 0)

        <div class="admin-order-list">

            @foreach ($orders as $order)

                <div class="admin-order-card">

                    <h2>
                        <a href="{{ route('admin.order-details', $order->id) }}">
                            Order #{{ $order->id }}
                        </a>
                    </h2>

                    <p>
                        Customer: {{ $order->user->name }}
                    </p>

                    <p>
                        Email: {{ $order->user->email }}
                    </p>

                    <p>
                        Total: ${{ $order->total }}
                    </p>

                    <p>
                        Status: {{ $order->status }}
                    </p>

                    <p>
                        Date: {{ $order->created_at }}
                    </p>

                </div>

            @endforeach

        </div>

    @else

        <p class="no-orders">
            No orders found
        </p>

    @endif

</section>

</x-layouts.app>

