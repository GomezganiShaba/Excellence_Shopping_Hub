<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('invoices', function (Blueprint $table) {
            $table->uuid('id')->primary()->default(DB::raw('gen_random_uuid()'));
            $table->string('invoice_number')->unique()->index();
            $table->foreignUuid('order_id')
                  ->references('id')
                  ->on('orders')
                  ->onDelete('restrict')
                  ->unique();
            $table->foreignUuid('client_id')
                  ->references('id')
                  ->on('clients')
                  ->onDelete('restrict')
                  ->index();
            $table->timestamp('invoice_date')->default(DB::raw('CURRENT_TIMESTAMP'))->index();
            $table->timestamp('due_date')->nullable()->index();
            $table->timestamp('paid_date')->nullable();

            // Amounts
            $table->decimal('subtotal', 15, 2)->default(0);
            $table->decimal('tax', 15, 2)->default(0);
            $table->decimal('total_amount', 15, 2)->default(0)->index();
            $table->decimal('amount_paid', 15, 2)->default(0);
            $table->decimal('balance_due', 15, 2)->default(0)->index();

            $table->enum('status', ['draft', 'sent', 'paid', 'overdue', 'cancelled'])
                  ->default('draft')
                  ->index();

            $table->string('currency_code', 3)->default('USD');
            $table->decimal('exchange_rate', 10, 4)->default(1.0000);

            $table->string('payment_method')->nullable();
            $table->string('transaction_id')->nullable()->index();
            $table->jsonb('payment_details')->nullable();

            // Billing Address (snapshot)
            $table->text('billing_address');
            $table->text('shipping_address');

            $table->text('notes')->nullable();
            $table->text('terms')->nullable();
            $table->jsonb('metadata')->nullable();

            $table->foreignUuid('created_by')->references('id')->on('users');
            $table->foreignUuid('updated_by')->nullable()->references('id')->on('users');

            $table->timestamps();
            $table->softDeletes();

            $table->index(['status', 'due_date']);
            $table->index(['client_id', 'status']);
            $table->index(['invoice_date', 'total_amount']);
            $table->index(['status', 'balance_due'])->where('status', 'overdue');

            // Partial index for overdue invoices
            $table->index(['due_date', 'status'])->where('status', 'overdue');
        });

        DB::statement("COMMENT ON TABLE invoices IS 'Invoices generated from orders'");
        DB::statement("COMMENT ON COLUMN invoices.balance_due IS 'Remaining amount to be paid'");
    }

    public function down(): void
    {
        Schema::dropIfExists('invoices');
    }
};
