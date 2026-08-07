<?php

namespace App\Http\Controllers\Api\Orders;

use App\Http\Controllers\Controller;
use App\Models\QualityControl;
use Illuminate\Http\Request;

class QualityControlController extends Controller
{
    public function index(Request $request) { return response()->json(QualityControl::with(['order:id,order_number', 'inspector:id,name'])->when($request->filled('status'), fn ($q) => $q->where('status', $request->input('status')))->latest('inspection_date')->paginate($request->integer('per_page', 15))); }
    public function store(Request $request) { $data = $this->validated($request); $data['inspector_id'] = $request->user()->id; return response()->json(['data' => QualityControl::create($data)->load(['order:id,order_number', 'inspector:id,name'])], 201); }
    public function show(QualityControl $qualityControl) { return response()->json(['data' => $qualityControl->load(['order:id,order_number', 'inspector:id,name'])]); }
    public function update(Request $request, QualityControl $qualityControl) { $qualityControl->update($this->validated($request, true)); return response()->json(['data' => $qualityControl->fresh()->load(['order:id,order_number', 'inspector:id,name'])]); }
    public function destroy(QualityControl $qualityControl) { $qualityControl->delete(); return response()->noContent(); }
    private function validated(Request $request, bool $partial = false): array { return $request->validate(['order_id' => [$partial ? 'sometimes' : 'required', 'uuid', 'exists:orders,id'], 'inspection_date' => ['nullable', 'date'], 'status' => ['sometimes', 'in:pending,passed,failed,needs_review'], 'checklist' => ['nullable', 'array'], 'findings' => ['nullable', 'array'], 'images' => ['nullable', 'array'], 'remarks' => ['nullable', 'string'], 'action_required' => ['nullable', 'string'], 'passing_score' => ['nullable', 'numeric', 'min:0', 'max:100'], 'actual_score' => ['nullable', 'numeric', 'min:0', 'max:100']]); }
}
