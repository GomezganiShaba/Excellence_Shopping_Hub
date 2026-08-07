<?php

namespace App\Http\Controllers\Api\Dashboard;

use App\Http\Controllers\Controller;
use App\Models\Client;
use App\Models\LoginHistory;
use App\Models\Order;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Carbon;

class DashboardController extends Controller
{
    public function __invoke()
    {
        $now = Carbon::now();
        $currentPeriodStart = $now->copy()->subDays(30);
        $previousPeriodStart = $now->copy()->subDays(60);
        $previousPeriodEnd = $currentPeriodStart;

        $totalRevenue = (float) Order::where('status', 'delivered')->sum('total_amount');
        $currentRevenue = (float) Order::where('status', 'delivered')->whereBetween('order_date', [$currentPeriodStart, $now])->sum('total_amount');
        $previousRevenue = (float) Order::where('status', 'delivered')->whereBetween('order_date', [$previousPeriodStart, $previousPeriodEnd])->sum('total_amount');

        $totalCost = (float) Order::where('status', 'delivered')->sum('subtotal');
        $profitMargin = $totalRevenue > 0 ? round((($totalRevenue - $totalCost) / $totalRevenue) * 100, 2) : 0;
        $revenueChange = $previousRevenue > 0 ? round((($currentRevenue - $previousRevenue) / $previousRevenue) * 100, 2) : ($currentRevenue > 0 ? 100.0 : 0.0);

        $revenueTrend = Order::where('status', 'delivered')
            ->whereBetween('order_date', [$now->copy()->subDays(7), $now])
            ->select(DB::raw('DATE(order_date) as date'), DB::raw('SUM(total_amount) as value'))
            ->groupBy('date')
            ->orderBy('date')
            ->get()
            ->map(fn ($row) => ['date' => $row->date, 'value' => (float) $row->value]);

        $orderStats = Order::select('status', DB::raw('count(*) as count'))
            ->groupBy('status')
            ->get()
            ->map(fn ($row) => ['status' => $row->status, 'count' => $row->count]);

        $orderBreakdown = $orderStats->mapWithKeys(fn ($row) => [$row['status'] => $row['count']])->toArray();

        $recentLoginAttempts = LoginHistory::latest('created_at')
            ->limit(5)
            ->get(['id', 'email', 'device_name', 'ip_address', 'user_agent', 'was_successful', 'created_at']);

        return response()->json(['data' => [
            'totalRevenue' => $totalRevenue,
            'revenueChange' => $revenueChange,
            'activeOrders' => Order::whereNotIn('status', ['delivered', 'cancelled'])->count(),
            'orderBreakdown' => $orderBreakdown,
            'totalClients' => Client::where('status', 'active')->count(),
            'newClients' => Client::where('status', 'active')->where('created_at', '>=', $currentPeriodStart)->count(),
            'profitMargin' => $profitMargin,
            'totalCost' => $totalCost,
            'revenueTrend' => $revenueTrend,
            'orderStats' => $orderStats,
            'recentOrders' => Order::with('client')->latest('order_date')->limit(5)->get(),
            'recentLoginAttempts' => $recentLoginAttempts,
        ]]);
    }

}
