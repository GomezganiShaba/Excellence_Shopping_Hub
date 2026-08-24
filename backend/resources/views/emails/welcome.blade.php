<x-mail::message>
# Welcome to Excellence Shopping Hub

Hello {{ $user->name }},

Your account has been successfully created by the Administrator. Below are your login credentials:

- **Email**: {{ $user->email }}
- **Role**: {{ ucfirst($user->role) }}
- **Temporary Password**: {{ $plainPassword }}

Please click the button below to sign in and update your password.

<x-mail::button :url="config('app.frontend_url') ?? 'http://localhost:5173'">
Sign In to Dashboard
</x-mail::button>

Thanks,<br>
{{ config('app.name') }}
</x-mail::message>
