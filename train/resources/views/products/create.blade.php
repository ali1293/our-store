<x-layouts.app>
<section class="product-form">
    <h1>Add New Product</h1>

   @if ($errors->any())
    <div class="error-message">
        @foreach ($errors->all() as $error)
            <p>{{ $error }}</p>
        @endforeach
    </div>
@endif
    <form method="POST" action="{{ route('products.store') }}">
        @csrf
        <div>
<label for="name">Product Name</label>
<input type="text" id="name" name="name">
        </div>

        <div>
            <label for="description">Description</label>
            <textarea name="description" id="description"></textarea>
        </div>

        <div>
            <label for="price">Price</label>
            <input type="number" id="price" name="price" step="0.01">
        </div>

        <div>
<label for="stock">Stock</label>
<input type="number" id="stock" name="stock">

        </div>

       <button type="submit">Add Product</button>
    </form>
</section>

</x-layouts.app>
