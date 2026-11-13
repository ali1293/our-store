
<x-layouts.app title="Products">

<section class="products">

    <h1>Our Products</h1>

    <div class="product-container">

        @foreach ($products as $product)

            <div class="product-card">

                <h2>{{ $product->name }}</h2>

                <p>{{ $product->description }}</p>

                <p>{{ $product->price }}</p>

                <p>{{ $product->stock }}</p>

                <a href="{{ route('products.show', $product->id) }}">
                    View Details
                </a>

                <form method="POST" action="{{ route('cart.add', $product->id) }}">

                    @csrf

                    <button type="submit">
                        Add to Cart
                    </button>

                </form>

                @auth

                    @if (auth()->user()->is_admin)

                        <form
                            method="POST"
                            action="{{ route('products.destroy', $product->id) }}"
                        >

                            @csrf
                            @method('DELETE')

                            <button type="submit">
                                Delete
                            </button>

                        </form>

                    @endif

                @endauth

            </div>

        @endforeach

    </div>

</section>

</x-layouts.app>

