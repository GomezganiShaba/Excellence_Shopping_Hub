<?php

namespace App\Providers;

use Illuminate\Support\ServiceProvider;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Http\Request;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        // Define login rate limiter (5 attempts per 10 minutes per email/IP)
        RateLimiter::for('login', function (Request $request) {
            return Limit::perMinutes(10, 5)->by($request->input('email') ?: $request->ip());
        });
    }
}
