<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('clients', function (Blueprint $table) {
            $table->uuid('id')->primary()->default(DB::raw('gen_random_uuid()'));
            $table->string('client_code')->unique()->index();
            $table->string('company_name')->nullable()->index();
            $table->string('contact_person')->index();
            $table->string('email')->unique()->index();
            $table->string('phone')->nullable();
            $table->string('alternate_phone')->nullable();
            $table->text('billing_address');
            $table->text('shipping_address');
            $table->enum('client_type', ['B2B', 'B2C'])->default('B2C')->index();
            $table->enum('status', ['active', 'inactive', 'suspended'])->default('active')->index();
            $table->jsonb('preferences')->nullable();
            $table->jsonb('metadata')->nullable();
            $table->decimal('total_spent', 15, 2)->default(0);
            $table->integer('total_orders')->default(0);
            $table->timestamp('last_order_date')->nullable();
            $table->text('notes')->nullable();
            $table->timestamps();
            $table->softDeletes();

            // PostgreSQL specific indexes
            $table->index(['client_type', 'status']);
            $table->index(['email', 'deleted_at']);
            $table->index(['company_name', 'contact_person']);
            $table->index(['total_spent', 'total_orders']);

            // Full-text search index
            $table->index(['company_name', 'contact_person', 'email'], 'clients_search_idx')->algorithm('gin');

            // Partial index for active clients
            $table->index(['client_type', 'total_spent'])->where('status', 'active');
        });

        DB::statement("COMMENT ON TABLE clients IS 'Client directory for B2B and B2C customers'");
        DB::statement("COMMENT ON COLUMN clients.total_spent IS 'Total amount spent by client across all orders'");
        DB::statement("COMMENT ON COLUMN clients.total_orders IS 'Total number of completed orders'");
    }

    public function down(): void
    {
        Schema::dropIfExists('clients');
    }
};
