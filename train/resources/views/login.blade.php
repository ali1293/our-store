
<x-layouts.app title="Login">

<section class="login">

    <h1>Login</h1>

    @if ($errors->any())

        <div class="login-errors">

            @foreach ($errors->all() as $error)

                <p>{{ $error }}</p>

            @endforeach

        </div>

    @endif

    <form method="POST" action="{{ route('login') }}">

        @csrf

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

        <button type="submit">
            Login
        </button>

    </form>

</section>

</x-layouts.app>

