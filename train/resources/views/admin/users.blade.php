
<x-layouts.app title="Manage Users">

<section class="admin-users">

    <h1>Manage Users</h1>

    @if($users->count() > 0)

        <div class="admin-user-list">

            @foreach($users as $user)

                <div class="admin-user-card">

                    <h2>
                        <a href="{{ route('admin.user-details', $user->id) }}">
                            {{ $user->name }}
                        </a>
                    </h2>

                    <p>
                        Email: {{ $user->email }}
                    </p>

                    <p>
                        Admin: {{ $user->is_admin ? 'Yes' : 'No' }}
                    </p>

                    <p>
                        Registered: {{ $user->created_at }}
                    </p>

                </div>

            @endforeach

        </div>

    @else

        <p class="no-users">
            No users found
        </p>

    @endif

</section>

</x-layouts.app>

