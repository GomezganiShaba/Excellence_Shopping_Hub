<?php

namespace App\Http\Controllers\Api\Invoices;

use App\Http\Controllers\Controller;
use App\Models\Invoice;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Illuminate\Support\Str;

class InvoiceController extends Controller
{
    public function index(Request $request)
    {
<<<<<<< HEAD
        $query = Invoice::with(['client:id,company_name,contact_person,email', 'order:id,order_number', 'creator:id,name'])->latest('invoice_date');
=======
        $query = Invoice::with(['client:id,name,email', 'order:id,order_number', 'creator:id,name'])->latest('invoice_date');
>>>>>>> 09465e87183d1438295740e1002a2606739bd01a

        if ($search = $request->string('search')->trim()->value()) {
            $query->where(function ($q) use ($search) {
                $q->where('invoice_number', 'ilike', "%{$search}%")
                  ->orWhere('transaction_id', 'ilike', "%{$search}%");
            });
        }

        if ($status = $request->string('status')->trim()->value()) {
            $query->where('status', $status);
        }

        return response()->json($query->paginate($request->integer('per_page', 15)));
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'order_id' => ['required', 'uuid', 'exists:orders,id'],
            'client_id' => ['required', 'uuid', 'exists:clients,id'],
            'due_date' => ['nullable', 'date'],
            'subtotal' => ['required', 'numeric', 'min:0'],
            'tax' => ['sometimes', 'numeric', 'min:0'],
            'total_amount' => ['required', 'numeric', 'min:0'],
            'currency_code' => ['sometimes', 'string', 'max:3'],
            'billing_address' => ['required', 'string'],
            'shipping_address' => ['required', 'string'],
            'notes' => ['nullable', 'string'],
            'terms' => ['nullable', 'string'],
        ]);

        $validated['invoice_number'] = 'INV-' . strtoupper(Str::random(8));
        $validated['invoice_date'] = now();
        $validated['status'] = 'draft';
        $validated['amount_paid'] = 0;
        $validated['balance_due'] = $validated['total_amount'];
        $validated['created_by'] = $request->user()->id;

        $invoice = Invoice::create($validated);

        return response()->json(['invoice' => $invoice->load(['client', 'order'])], 201);
    }

    public function show(Invoice $invoice)
    {
        return response()->json(['invoice' => $invoice->load(['client', 'order', 'creator', 'updater'])]);
    }

    public function update(Request $request, Invoice $invoice)
    {
        $validated = $request->validate([
            'due_date' => ['nullable', 'date'],
            'paid_date' => ['nullable', 'date'],
            'subtotal' => ['sometimes', 'numeric', 'min:0'],
            'tax' => ['sometimes', 'numeric', 'min:0'],
            'total_amount' => ['sometimes', 'numeric', 'min:0'],
            'amount_paid' => ['sometimes', 'numeric', 'min:0'],
            'status' => ['sometimes', Rule::in(['draft', 'sent', 'paid', 'overdue', 'cancelled'])],
            'payment_method' => ['nullable', 'string'],
            'transaction_id' => ['nullable', 'string'],
            'billing_address' => ['sometimes', 'string'],
            'shipping_address' => ['sometimes', 'string'],
            'notes' => ['nullable', 'string'],
            'terms' => ['nullable', 'string'],
        ]);

        if (isset($validated['amount_paid']) || isset($validated['total_amount'])) {
            $total = $validated['total_amount'] ?? $invoice->total_amount;
            $paid = $validated['amount_paid'] ?? $invoice->amount_paid;
            $validated['balance_due'] = max(0, $total - $paid);
            if ($validated['balance_due'] == 0 && $total > 0) {
                $validated['status'] = 'paid';
                $validated['paid_date'] = now();
            }
        }

        $validated['updated_by'] = $request->user()->id;

        $invoice->update($validated);

        return response()->json(['invoice' => $invoice->fresh(['client', 'order'])]);
    }

    public function approve(Request $request, Invoice $invoice)
    {
        $invoice->update([
            'status' => 'sent',
            'updated_by' => $request->user()->id,
        ]);

        return response()->json(['message' => 'Invoice approved and marked as sent.', 'invoice' => $invoice]);
    }

    public function destroy(Invoice $invoice)
    {
        $invoice->delete();
        return response()->noContent();
    }

    public function export(Request $request)
    {
        $invoices = Invoice::with(['client', 'order'])->latest('invoice_date')->get();

        $headers = [
            'Content-Type' => 'text/csv',
            'Content-Disposition' => 'attachment; filename="invoices_export_' . date('Y_m_d_His') . '.csv"',
        ];

        $callback = function () use ($invoices) {
            $file = fopen('php://output', 'w');
            fputcsv($file, ['ID', 'Invoice Number', 'Client', 'Order ID', 'Date', 'Due Date', 'Total Amount', 'Amount Paid', 'Balance Due', 'Status']);

            foreach ($invoices as $inv) {
                fputcsv($file, [
                    $inv->id,
                    $inv->invoice_number,
                    $inv->client ? $inv->client->name : 'N/A',
                    $inv->order_id,
                    $inv->invoice_date ? $inv->invoice_date->toIso8601String() : '',
                    $inv->due_date ? $inv->due_date->toIso8601String() : '',
                    $inv->total_amount,
                    $inv->amount_paid,
                    $inv->balance_due,
                    $inv->status,
                ]);
            }
            fclose($file);
        };

        return response()->stream($callback, 200, $headers);
    }
}
