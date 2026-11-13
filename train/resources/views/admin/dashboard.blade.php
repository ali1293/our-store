
<x-layouts.app title="Admin Dashboard">

<section class="admin-dashboard">

    <h1>Admin Dashboard</h1>

    <p class="admin-welcome">
        Welcome to the Admin Panel
    </p>

    <h2>Admin Area</h2>

    <div class="admin-links">

        <a href="{{ route('admin.products') }}">
            Products Management
        </a>

        <a href="{{ route('admin.orders') }}">
            Orders Management
        </a>

        <a href="{{ route('admin.users') }}">
            Users Management
        </a>

    </div>

</section>

</x-layouts.app>

