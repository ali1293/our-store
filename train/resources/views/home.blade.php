<x-layouts.app title="Home">

    <section class="hero">

        <div class="hero-content">

            <p class="hero-label">WELCOME TO MY STORE</p>

            <h1>Everything You Need, All in One Place</h1>

            <p class="hero-text">
                Discover quality products at great prices.
                Shop easily and enjoy a simple shopping experience.
            </p>

            <a href="{{ route('products') }}" class="hero-button">
                Shop Now
            </a>

        </div>

    </section>

    @auth
        <section class="welcome-section">
            <h2>Welcome back, {{ Auth::user()->name }}!</h2>

            <a href="{{ route('orders') }}" class="secondary-button">
                My Orders
            </a>
        </section>
    @endauth

</x-layouts.app>
