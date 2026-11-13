
<x-layouts.app title="Register">

<section class="register">

    <h1>Register</h1>

    @if ($errors->any())

        <div class="register-errors">

            @foreach ($errors->all() as $error)

                <p>{{ $error }}</p>

            @endforeach

        </div>

    @endif

    <form method="POST" action="{{ route('register') }}">

        @csrf

        <input
            type="text"
            name="name"
            placeholder="Name"
        >

        <input
            type="email"
            name="email"
            placeholder="Email"
        >

        <input
            type="password"
            name="password"
            placeholder="Password"
        >

        <input
            type="password"
            name="password_confirmation"
            placeholder="Confirm Password"
        >

        <button type="submit">
            Register
        </button>

    </form>

</section>

</x-layouts.app>

