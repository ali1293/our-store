
<nav class="navbar">

    <div class="logo">
        My Store
    </div>

    <ul class="nav-links">

        <li>
            <a href="{{ route('home') }}">Home</a>
        </li>

        <li>
            <a href="{{ route('products') }}">Products</a>
        </li>

        <li>
            <a href="{{ route('cart') }}">Cart</a>
        </li>

        @auth

            <li>
                <a href="{{ route('orders') }}">My Orders</a>
            </li>

            @if (auth()->user()->is_admin)

                <li>
                    <a href="{{ route('admin.dashboard') }}">
                        Admin Panel
                    </a>
                </li>

            @endif

            <li>
                <form method="POST" action="{{ route('logout') }}">

                    @csrf

                    <button type="submit">
                        Logout
                    </button>

                </form>
            </li>

        @else

            <li>
                <a href="{{ route('login.page') }}">Login</a>
            </li>

            <li>
                <a href="{{ route('register.page') }}">Register</a>
            </li>

        @endauth

    </ul>

</nav>

