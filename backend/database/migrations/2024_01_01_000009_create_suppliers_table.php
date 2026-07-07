<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('suppliers', function (Blueprint $table) {
            $table->uuid('id')->primary()->default(DB::raw('gen_random_uuid()'));
            $table->string('supplier_code')->unique()->index();
            $table->string('company_name')->unique()->index();
            $table->string('contact_person')->index();
            $table->string('email')->unique()->index();
            $table->string('phone')->nullable();
            $table->string('alternate_phone')->nullable();
            $table->text('address');
            $table->string('website')->nullable();
            $table->string('tax_id')->nullable()->index();
            $table->string('payment_terms')->nullable();
            $table->jsonb('bank_details')->nullable();
            $table->jsonb('preferences')->nullable();
            $table->jsonb('metadata')->nullable();
            $table->enum('status', ['active', 'inactive', 'suspended'])->default('active')->index();
            $table->text('notes')->nullable();
            $table->timestamps();
            $table->softDeletes();

            $table->index(['status', 'company_name']);
            $table->index(['email', 'phone']);
            $table->index(['company_name', 'contact_person']);

            // Full-text search
            $table->index(['company_name', 'contact_person', 'email'], 'suppliers_search_idx')->algorithm('gin');
        });

        DB::statement("COMMENT ON TABLE suppliers IS 'Supplier/vendor directory'");
        DB::statement("COMMENT ON COLUMN suppliers.bank_details IS 'Bank account information for payments'");
    }

    public function down(): void
    {
        Schema::dropIfExists('suppliers');
    }
};
