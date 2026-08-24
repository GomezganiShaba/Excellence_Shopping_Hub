<?php

namespace App\Http\Controllers\Api\Orders;

use App\Http\Controllers\Controller;
use App\Models\Shipment;
use Illuminate\Http\Request;

class ShipmentController extends Controller
{
    public function index(Request $request) { return response()->json(Shipment::with('order:id,order_number')->when($request->filled('status'), fn ($q) => $q->where('status', $request->input('status')))->latest()->paginate($request->integer('per_page', 15))); }
    public function store(Request $request) { $data = $this->validated($request); $data['created_by'] = $request->user()->id; $data['updated_by'] = $request->user()->id; return response()->json(['data' => Shipment::create($data)->load('order:id,order_number')], 201); }
    public function show(Shipment $shipment) { return response()->json(['data' => $shipment->load('order:id,order_number')]); }
    public function update(Request $request, Shipment $shipment) { $data = $this->validated($request, true); $data['updated_by'] = $request->user()->id; $shipment->update($data); return response()->json(['data' => $shipment->fresh()->load('order:id,order_number')]); }
    public function approve(Request $request, Shipment $shipment) { $shipment->update(['status' => 'in_transit', 'shipped_date' => $shipment->shipped_date ?? now(), 'updated_by' => $request->user()->id]); return response()->json(['data' => $shipment->fresh()->load('order:id,order_number'), 'message' => 'Shipment approved and released for transit.']); }
    public function destroy(Shipment $shipment) { $shipment->delete(); return response()->noContent(); }
    private function validated(Request $request, bool $partial = false): array { return $request->validate(['order_id' => [$partial ? 'sometimes' : 'required', 'uuid', 'exists:orders,id'], 'tracking_number' => [$partial ? 'sometimes' : 'required', 'string', 'max:255', 'unique:shipments,tracking_number,'.($request->route('shipment')?->id ?? 'NULL')], 'carrier' => [$partial ? 'sometimes' : 'required', 'string', 'max:255'], 'service_type' => ['nullable', 'string', 'max:255'], 'shipping_cost' => ['sometimes', 'numeric', 'min:0'], 'shipped_date' => ['nullable', 'date'], 'estimated_delivery' => ['nullable', 'date'], 'actual_delivery' => ['nullable', 'date'], 'status' => ['sometimes', 'in:pending,in_transit,delivered,delayed,exception'], 'origin_address' => [$partial ? 'sometimes' : 'required', 'string'], 'destination_address' => [$partial ? 'sometimes' : 'required', 'string'], 'tracking_history' => ['nullable', 'array'], 'notes' => ['nullable', 'string']]); }
}
