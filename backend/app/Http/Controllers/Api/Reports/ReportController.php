<?php

namespace App\Http\Controllers\Api\Reports;

use App\Http\Controllers\Controller;
use App\Models\Client;
use App\Models\Order;
use Illuminate\Support\Facades\DB;

class ReportController extends Controller
{
    public function index() { return response()->json(['data' => ['revenue' => route('reports.revenue', [], false), 'sales' => route('reports.sales', [], false), 'clients' => route('reports.clients', [], false)]]); }
    public function revenue() { return response()->json(['data' => Order::where('status', 'delivered')->selectRaw("DATE_TRUNC('month', order_date) as month, SUM(total_amount) as revenue, COUNT(*) as orders")->groupBy('month')->orderBy('month')->get()]); }
    public function sales() { return response()->json(['data' => Order::select('status', DB::raw('COUNT(*) as count'), DB::raw('SUM(total_amount) as total'))->groupBy('status')->get()]); }
    public function clients() { return response()->json(['data' => Client::orderByDesc('total_spent')->limit(20)->get(['id', 'client_code', 'company_name', 'contact_person', 'total_spent', 'total_orders', 'last_order_date'])]); }
}
