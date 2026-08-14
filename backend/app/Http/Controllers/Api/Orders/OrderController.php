<?php

namespace App\Http\Controllers\Api\Orders;

use App\Http\Controllers\Controller;
use App\Models\Order;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class OrderController extends Controller
{
    public function index(Request $request) {
        $user = $request->user();
        $query = Order::with('client')->latest('order_date');

        if ($user && $user->role === 'sales') {
            $query->where(function ($q) use ($user) {
                $q->where('created_by', $user->id);
                if (\Schema::hasColumn('orders', 'sales_person_id')) {
                    $q->orWhere('sales_person_id', $user->id);
                }
            });
        } elseif ($user && $user->role === 'staff') {
            $query->where(function ($q) use ($user) {
                $q->where('created_by', $user->id);
                if (\Schema::hasColumn('orders', 'assigned_staff_id')) {
                    $q->orWhere('assigned_staff_id', $user->id);
                }
            });
        }

        if ($request->filled('status')) $query->where('status', $request->input('status'));
        if ($request->filled('client_id')) $query->where('client_id', $request->input('client_id'));
        if ($search = $request->string('search')->trim()->value()) $query->where(fn ($q) => $q->where('order_number', 'ilike', "%{$search}%")->orWhere('tracking_number', 'ilike', "%{$search}%"));
        return response()->json($query->paginate($request->integer('per_page', 15)));
    }

    public function store(Request $request) { $data = $this->validated($request); $data['order_number'] ??= 'ORD-'.now()->format('Ymd').'-'.Str::upper(Str::random(6)); $data['created_by'] = $request->user()->id; $data['updated_by'] = $request->user()->id; $this->calculateTotal($data); return response()->json(['data' => Order::create($data)->load('client')], 201); }
    public function show(Order $order) { return response()->json(['data' => $order->load(['client', 'items', 'qualityControls'])]); }
    public function update(Request $request, Order $order) { $data = $this->validated($request, true); $data['updated_by'] = $request->user()->id; $this->calculateTotal($data, $order); $order->update($data); return response()->json(['data' => $order->fresh()->load('client')]); }
    public function destroy(Order $order) { $order->delete(); return response()->noContent(); }
    private function calculateTotal(array &$data, ?Order $order = null): void { $fields = ['subtotal', 'shipping_cost', 'customs_duty', 'service_fee', 'tax']; $total = array_sum(array_map(fn ($field) => (float) ($data[$field] ?? $order?->{$field} ?? 0), $fields)) - (float) ($data['discount'] ?? $order?->discount ?? 0); $data['total_amount'] = max($total, 0); $data['amount_in_base_currency'] = $data['total_amount'] * (float) ($data['exchange_rate'] ?? $order?->exchange_rate ?? 1); }
    private function validated(Request $request, bool $partial = false): array { return $request->validate(['order_number' => ['nullable', 'string', 'max:64'], 'client_id' => [$partial ? 'sometimes' : 'required', 'uuid', 'exists:clients,id'], 'order_date' => ['sometimes', 'date'], 'estimated_delivery_date' => ['nullable', 'date'], 'actual_delivery_date' => ['nullable', 'date'], 'subtotal' => ['sometimes', 'numeric', 'min:0'], 'shipping_cost' => ['sometimes', 'numeric', 'min:0'], 'customs_duty' => ['sometimes', 'numeric', 'min:0'], 'service_fee' => ['sometimes', 'numeric', 'min:0'], 'tax' => ['sometimes', 'numeric', 'min:0'], 'discount' => ['sometimes', 'numeric', 'min:0'], 'currency_code' => ['sometimes', 'string', 'size:3'], 'exchange_rate' => ['sometimes', 'numeric', 'min:0'], 'status' => ['sometimes', 'in:pending,sourcing,purchasing,quality_control,shipping,delivered,cancelled'], 'payment_status' => ['sometimes', 'in:pending,partial,paid,refunded'], 'shipping_method' => ['nullable', 'string', 'max:255'], 'tracking_number' => ['nullable', 'string', 'max:255'], 'shipping_details' => ['nullable', 'array'], 'notes' => ['nullable', 'string'], 'internal_notes' => ['nullable', 'string'], 'metadata' => ['nullable', 'array'], 'custom_fields' => ['nullable', 'array']]); }
}
