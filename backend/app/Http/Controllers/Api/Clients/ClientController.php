<?php

namespace App\Http\Controllers\Api\Clients;

use App\Http\Controllers\Controller;
use App\Models\Client;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class ClientController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();
        $query = Client::query()->orderByDesc('created_at');

        if ($user && $user->role === 'sales') {
            $query->where(function ($q) use ($user) {
                $q->where('created_by', $user->id);
                if (\Schema::hasColumn('clients', 'sales_person_id')) {
                    $q->orWhere('sales_person_id', $user->id);
                }
            });
        }

        if ($search = $request->string('search')->trim()->value()) $query->where(fn ($q) => $q->where('company_name', 'ilike', "%{$search}%")->orWhere('contact_person', 'ilike', "%{$search}%")->orWhere('email', 'ilike', "%{$search}%"));
        if ($request->filled('status')) $query->where('status', $request->input('status'));
        return response()->json($query->paginate($request->integer('per_page', 15)));
    }
    public function store(Request $request) { $data = $this->validated($request); $data['client_code'] ??= 'CLI-'.Str::upper(Str::random(8)); return response()->json(['data' => Client::create($data)], 201); }
    public function show(Client $client) { return response()->json(['data' => $client->load('orders')]); }
    public function update(Request $request, Client $client) { $client->update($this->validated($request, true)); return response()->json(['data' => $client->fresh()]); }
    public function destroy(Client $client) { $client->delete(); return response()->noContent(); }
    private function validated(Request $request, bool $partial = false): array
    {
        $id = $request->route('client')?->id ?? 'NULL';
        return $request->validate(['client_code' => [$partial ? 'sometimes' : 'nullable', 'string', 'max:64', "unique:clients,client_code,{$id}"], 'company_name' => ['nullable', 'string', 'max:255'], 'contact_person' => [$partial ? 'sometimes' : 'required', 'string', 'max:255'], 'email' => [$partial ? 'sometimes' : 'required', 'email', 'max:255', "unique:clients,email,{$id}"], 'phone' => ['nullable', 'string', 'max:50'], 'alternate_phone' => ['nullable', 'string', 'max:50'], 'billing_address' => [$partial ? 'sometimes' : 'required', 'string'], 'shipping_address' => [$partial ? 'sometimes' : 'required', 'string'], 'client_type' => ['sometimes', 'in:B2B,B2C'], 'status' => ['sometimes', 'in:active,inactive,suspended'], 'preferences' => ['nullable', 'array'], 'metadata' => ['nullable', 'array'], 'notes' => ['nullable', 'string']]);
    }
}
