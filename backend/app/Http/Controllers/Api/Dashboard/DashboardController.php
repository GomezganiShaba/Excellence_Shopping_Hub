<?php

namespace App\Http\Controllers\Api\Dashboard;

use App\Http\Controllers\Controller;
use App\Models\Client;
use App\Models\Order;
use Illuminate\Support\Facades\DB;

class DashboardController extends Controller
{
    public function __invoke()
    {
        $revenue = (float) Order::where('status', 'delivered')->sum('total_amount');
        return response()->json(['data' => [
            'revenue' => $revenue,
            'orders' => Order::count(),
            'clients' => Client::where('status', 'active')->count(),
            'average_order_value' => (float) Order::where('status', 'delivered')->avg('total_amount'),
            'orders_by_status' => Order::select('status', DB::raw('count(*) as count'))->groupBy('status')->get(),
            'recent_orders' => Order::with('client')->latest('order_date')->limit(5)->get(),
        ]]);
    }
}
