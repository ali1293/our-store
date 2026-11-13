
<x-layouts.app title="User Details">

<section class="admin-user-details">

    @if (session('error'))
        <p class="admin-message error-message">
            {{ session('error') }}
        </p>
    @endif

    @if (session('success'))
        <p class="admin-message success-message">
            {{ session('success') }}
        </p>
    @endif

    <h1>User Details</h1>

    <div class="user-information">

        <h2>{{ $user->name }}</h2>

        <p>Email: {{ $user->email }}</p>

        <p>
            Admin: {{ $user->is_admin ? 'Yes' : 'No' }}
        </p>

        <p>
            Registered: {{ $user->created_at }}
        </p>

    </div>

    <div class="manage-role">

        <h2>Manage Role</h2>

        <form
            method="POST"
            action="{{ route('admin.user-role', $user->id) }}"
        >

            @csrf

            @method('PUT')

            <select name="is_admin">

                <option
                    value="0"
                    {{ !$user->is_admin ? 'selected' : '' }}
                >
                    User
                </option>

                <option
                    value="1"
                    {{ $user->is_admin ? 'selected' : '' }}
                >
                    Admin
                </option>

            </select>

            <button type="submit">
                Update Role
            </button>

        </form>

    </div>

    <div class="user-orders">

        <h2>Orders</h2>

        @if ($user->orders->count() > 0)

            @foreach ($user->orders as $order)

                <div class="user-order-card">

                    <h3>
                        <a href="{{ route('admin.order-details', $order->id) }}">
                            Order #{{ $order->id }}
                        </a>
                    </h3>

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

        @else

            <p class="no-user-orders">
                This user has no orders
            </p>

        @endif

    </div>

</section>

</x-layouts.app>

