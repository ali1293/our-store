
<x-layouts.app title="Manage Products">

<section class="admin-products">

    <h1>Manage Products</h1>

    <a class="add-product-button" href="{{ route('products.create') }}">
        Add New Product
    </a>

    <div class="admin-product-list">

        @foreach ($products as $product)

            <div class="admin-product-card">

                <div class="admin-product-info">

                    <h2>{{ $product->name }}</h2>

                    <p>Price: ${{ $product->price }}</p>

                    <p>Stock: {{ $product->stock }}</p>

                </div>

                <div class="admin-product-actions">

                    <a
                        class="edit-product-button"
                        href="{{ route('products.edit', $product->id) }}"
                    >
                        Edit
                    </a>

                    <form
                        method="POST"
                        action="{{ route('products.destroy', $product->id) }}"
                    >

                        @csrf

                        @method('DELETE')

                        <button
                            class="delete-product-button"
                            type="submit"
                        >
                            Delete
                        </button>

                    </form>

                </div>

            </div>

        @endforeach

    </div>

</section>

</x-layouts.app>

