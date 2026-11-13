
<x-layouts.app>
<section class="product-form">

    <h1>Edit Product</h1>

    <form method="post" action="{{ route('products.update', $product->id) }}">

        @csrf
        @method('PUT')

        <div>

            <label for="name">Product Name</label>

            <input
                type="text"
                id="name"
                name="name"
                value="{{ $product->name }}"
            >

        </div>

        <div>

            <label for="description">Description</label>

            <textarea
                name="description"
                id="description"
            >{{ $product->description }}</textarea>

        </div>

        <div>

            <label for="price">Price</label>

            <input
                type="number"
                name="price"
                id="price"
                step="0.01"
                value="{{ $product->price }}"
            >

        </div>

        <div>

            <label for="stock">Stock</label>

            <input
                type="number"
                name="stock"
                id="stock"
                value="{{ $product->stock }}"
            >

        </div>

        <button type="submit">
            Update Product
        </button>

    </form>

</section>
</x-layouts.app>

