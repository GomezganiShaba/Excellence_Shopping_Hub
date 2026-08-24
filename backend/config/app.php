<?php

return [
    'name' => env('APP_NAME', 'Excellence Shopping Hub API'),
    'env' => env('APP_ENV', 'production'),
    'debug' => (bool) env('APP_DEBUG', false),
    'url' => env('APP_URL', 'http://localhost'),
    'frontend_url' => env('FRONTEND_URL', 'http://localhost:5173'),
    'key' => env('APP_KEY'),
    'cipher' => 'AES-256-CBC',
    'timezone' => 'Africa/Johannesburg',
    'locale' => 'en',
    'fallback_locale' => 'en',
    'faker_locale' => 'en_US',
];
