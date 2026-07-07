from pathlib import Path
import textwrap

root = Path(r'c:\Users\Trappie21 Farook\Documents\GitHub\Excellence_Shopping_Hub\backend')

migrations = {
    'database/migrations/2014_10_12_000000_create_users_table.php': '''<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('users', function (Blueprint $table) {
            $table->uuid('id')->primary()->default(DB::raw('gen_random_uuid()'));
            $table->string('name');
            $table->string('email')->unique()->index();
            $table->timestamp('email_verified_at')->nullable();
            $table->string('password');
            $table->string('role')->default('staff')->index();
            $table->string('phone')->nullable();
            $table->string('avatar')->nullable();
            $table->jsonb('preferences')->nullable();
            $table->jsonb('permissions')->nullable();
            $table->boolean('is_active')->default(true)->index();
            $table->timestamp('last_login_at')->nullable();
            $table->ipAddress('last_login_ip')->nullable();
            $table->rememberToken();
            $table->timestamps();
            $table->softDeletes();

            $table->index(['email', 'is_active']);
            $table->index(['role', 'is_active']);
        });

        DB::statement("COMMENT ON TABLE users IS 'System users and authentication'");
        DB::statement("COMMENT ON COLUMN users.role IS 'User role: admin, manager, staff'");
    }

    public function down(): void
    {
        Schema::dropIfExists('users');
    }
};
''',
    'database/migrations/2014_10_12_100000_create_password_resets_table.php': '''<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('password_resets', function (Blueprint $table) {
            $table->string('email')->index();
            $table->string('token');
            $table->timestamp('created_at')->nullable();
            $table->timestamp('expires_at')->nullable();

            $table->index(['email', 'token']);
            $table->primary(['email', 'token']);
        });

        DB::statement("COMMENT ON TABLE password_resets IS 'Password reset tokens for users'");
    }

    public function down(): void
    {
        Schema::dropIfExists('password_resets');
    }
};
''',
    'database/migrations/2019_12_14_000001_create_personal_access_tokens_table.php': '''<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('personal_access_tokens', function (Blueprint $table) {
            $table->uuid('id')->primary()->default(DB::raw('gen_random_uuid()'));
            $table->uuidMorphs('tokenable');
            $table->string('name');
            $table->string('token', 64)->unique();
            $table->text('abilities')->nullable();
            $table->timestamp('last_used_at')->nullable();
            $table->timestamp('expires_at')->nullable();
            $table->timestamps();

            $table->index(['tokenable_type', 'tokenable_id']);
            $table->index(['token', 'tokenable_type']);
        });

        DB::statement("COMMENT ON TABLE personal_access_tokens IS 'API authentication tokens using Sanctum'");
    }

    public function down(): void
    {
        Schema::dropIfExists('personal_access_tokens');
    }
};
''',
    'database/migrations/2024_01_01_000001_create_clients_table.php': '''<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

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

            $table->index(['client_type', 'status']);
            $table->index(['email', 'deleted_at']);
            $table->index(['company_name', 'contact_person']);
            $table->index(['total_spent', 'total_orders']);
            $table->index(['company_name', 'contact_person', 'email'], 'clients_search_idx')->algorithm('gin');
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
''',
    'database/migrations/2024_01_01_000003_create_categories_table.php': '''<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('categories', function (Blueprint $table) {
            $table->uuid('id')->primary()->default(DB::raw('gen_random_uuid()'));
            $table->uuid('parent_id')->nullable()->index();
            $table->string('name')->unique()->index();
            $table->string('slug')->unique()->index();
            $table->text('description')->nullable();
            $table->string('icon')->nullable();
            $table->string('color')->nullable();
            $table->integer('sort_order')->default(0);
            $table->boolean('is_active')->default(true)->index();
            $table->jsonb('metadata')->nullable();
            $table->timestamps();
            $table->softDeletes();

            $table->index(['parent_id', 'is_active']);
            $table->index(['name', 'slug']);
            $table->index(['parent_id', 'sort_order']);
        });

        DB::statement("COMMENT ON TABLE categories IS 'Product and service categories'");
        DB::statement("COMMENT ON COLUMN categories.parent_id IS 'Self-referencing for nested categories'");
    }

    public function down(): void
    {
        Schema::dropIfExists('categories');
    }
};
''',
    'database/migrations/2024_01_01_000002_create_products_table.php': '''<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('products', function (Blueprint $table) {
            $table->uuid('id')->primary()->default(DB::raw('gen_random_uuid()'));
            $table->uuid('category_id')->nullable()->index();
            $table->uuid('supplier_id')->nullable()->index();
            $table->string('sku')->unique()->index();
            $table->string('name')->index();
            $table->string('slug')->unique()->index();
            $table->text('description')->nullable();
            $table->text('specifications')->nullable();
            $table->decimal('cost_price', 15, 2)->default(0);
            $table->decimal('selling_price', 15, 2)->default(0);
            $table->decimal('weight', 10, 3)->nullable();
            $table->jsonb('dimensions')->nullable();
            $table->jsonb('images')->nullable();
            $table->jsonb('variants')->nullable();
            $table->jsonb('metadata')->nullable();
            $table->integer('stock_quantity')->default(0);
            $table->integer('min_stock_level')->default(0);
            $table->enum('status', ['active', 'inactive', 'discontinued'])->default('active')->index();
            $table->timestamps();
            $table->softDeletes();

            $table->index(['category_id', 'status']);
            $table->index(['supplier_id', 'status']);
            $table->index(['sku', 'name']);
            $table->index(['cost_price', 'selling_price']);
            $table->index(['name', 'description', 'sku'], 'products_search_idx')->algorithm('gin');
            $table->index(['category_id', 'selling_price'])->where('status', 'active');
        });

        DB::statement("COMMENT ON TABLE products IS 'Product catalog for sourcing and sales'");
        DB::statement("COMMENT ON COLUMN products.cost_price IS 'Cost price for calculating margins'");
        DB::statement("COMMENT ON COLUMN products.selling_price IS 'Selling price to clients'");
    }

    public function down(): void
    {
        Schema::dropIfExists('products');
    }
};
''',
    'database/migrations/2024_01_01_000004_create_orders_table.php': '''<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('orders', function (Blueprint $table) {
            $table->uuid('id')->primary()->default(DB::raw('gen_random_uuid()'));
            $table->string('order_number')->unique()->index();
            $table->foreignUuid('client_id')->references('id')->on('clients')->onDelete('restrict')->index();
            $table->timestamp('order_date')->default(DB::raw('CURRENT_TIMESTAMP'))->index();
            $table->timestamp('estimated_delivery_date')->nullable();
            $table->timestamp('actual_delivery_date')->nullable();
            $table->decimal('subtotal', 15, 2)->default(0);
            $table->decimal('shipping_cost', 15, 2)->default(0);
            $table->decimal('customs_duty', 15, 2)->default(0);
            $table->decimal('service_fee', 15, 2)->default(0);
            $table->decimal('tax', 15, 2)->default(0);
            $table->decimal('discount', 15, 2)->default(0);
            $table->decimal('total_amount', 15, 2)->default(0)->index();
            $table->string('currency_code', 3)->default('USD')->index();
            $table->decimal('exchange_rate', 10, 4)->default(1.0000);
            $table->decimal('amount_in_base_currency', 15, 2)->nullable()->index();
            $table->enum('status', ['pending', 'sourcing', 'purchasing', 'quality_control', 'shipping', 'delivered', 'cancelled'])->default('pending')->index();
            $table->enum('payment_status', ['pending', 'partial', 'paid', 'refunded'])->default('pending')->index();
            $table->string('shipping_method')->nullable();
            $table->string('tracking_number')->nullable()->index();
            $table->jsonb('shipping_details')->nullable();
            $table->text('notes')->nullable();
            $table->text('internal_notes')->nullable();
            $table->jsonb('metadata')->nullable();
            $table->jsonb('custom_fields')->nullable();
            $table->foreignUuid('created_by')->references('id')->on('users');
            $table->foreignUuid('updated_by')->nullable()->references('id')->on('users');
            $table->timestamp('status_changed_at')->nullable();
            $table->timestamps();
            $table->softDeletes();

            $table->index(['status', 'order_date']);
            $table->index(['client_id', 'status']);
            $table->index(['order_number', 'client_id']);
            $table->index(['created_at', 'status']);
            $table->index(['total_amount', 'order_date']);
            $table->index(['status', 'order_date'])->whereIn('status', ['pending', 'sourcing', 'purchasing', 'quality_control', 'shipping']);
            $table->index(['order_date', 'total_amount'])->where('status', 'delivered');
            $table->index(['order_number', 'tracking_number'], 'orders_search_idx')->algorithm('gin');
        });

        DB::statement("COMMENT ON TABLE orders IS 'Main orders table with full lifecycle tracking'");
        DB::statement("COMMENT ON COLUMN orders.total_amount IS 'Total amount including all fees and taxes'");
        DB::statement("COMMENT ON COLUMN orders.amount_in_base_currency IS 'Total amount converted to base currency (USD)'");
        DB::statement("COMMENT ON COLUMN orders.status IS 'Order lifecycle status'");
    }

    public function down(): void
    {
        Schema::dropIfExists('orders');
    }
};
''',
    'database/migrations/2024_01_01_000005_create_order_items_table.php': '''<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('order_items', function (Blueprint $table) {
            $table->uuid('id')->primary()->default(DB::raw('gen_random_uuid()'));
            $table->foreignUuid('order_id')->references('id')->on('orders')->onDelete('cascade')->index();
            $table->foreignUuid('product_id')->nullable()->references('id')->on('products')->onDelete('set null')->index();
            $table->string('product_name')->index();
            $table->string('sku')->nullable()->index();
            $table->text('description')->nullable();
            $table->integer('quantity')->default(1);
            $table->decimal('unit_price', 15, 2);
            $table->decimal('total_price', 15, 2)->index();
            $table->decimal('weight', 10, 3)->nullable();
            $table->jsonb('specifications')->nullable();
            $table->jsonb('metadata')->nullable();
            $table->timestamps();

            $table->index(['order_id', 'product_id']);
            $table->index(['sku', 'product_name']);
            $table->index(['product_id', 'total_price'])->where('total_price', '>', 1000);
        });

        DB::statement("COMMENT ON TABLE order_items IS 'Individual items within orders'");
        DB::statement("COMMENT ON COLUMN order_items.total_price IS 'Quantity × Unit Price'");
    }

    public function down(): void
    {
        Schema::dropIfExists('order_items');
    }
};
''',
    'database/migrations/2024_01_01_000006_create_invoices_table.php': '''<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('invoices', function (Blueprint $table) {
            $table->uuid('id')->primary()->default(DB::raw('gen_random_uuid()'));
            $table->string('invoice_number')->unique()->index();
            $table->foreignUuid('order_id')->references('id')->on('orders')->onDelete('restrict')->unique();
            $table->foreignUuid('client_id')->references('id')->on('clients')->onDelete('restrict')->index();
            $table->timestamp('invoice_date')->default(DB::raw('CURRENT_TIMESTAMP'))->index();
            $table->timestamp('due_date')->nullable()->index();
            $table->timestamp('paid_date')->nullable();
            $table->decimal('subtotal', 15, 2)->default(0);
            $table->decimal('tax', 15, 2)->default(0);
            $table->decimal('total_amount', 15, 2)->default(0)->index();
            $table->decimal('amount_paid', 15, 2)->default(0);
            $table->decimal('balance_due', 15, 2)->default(0)->index();
            $table->enum('status', ['draft', 'sent', 'paid', 'overdue', 'cancelled'])->default('draft')->index();
            $table->string('currency_code', 3)->default('USD');
            $table->decimal('exchange_rate', 10, 4)->default(1.0000);
            $table->string('payment_method')->nullable();
            $table->string('transaction_id')->nullable()->index();
            $table->jsonb('payment_details')->nullable();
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
''',
    'database/migrations/2024_01_01_000007_create_shipments_table.php': '''<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('shipments', function (Blueprint $table) {
            $table->uuid('id')->primary()->default(DB::raw('gen_random_uuid()'));
            $table->foreignUuid('order_id')->references('id')->on('orders')->onDelete('cascade')->unique()->index();
            $table->string('tracking_number')->unique()->index();
            $table->string('carrier')->index();
            $table->string('service_type')->nullable();
            $table->decimal('shipping_cost', 15, 2)->default(0);
            $table->timestamp('shipped_date')->nullable()->index();
            $table->timestamp('estimated_delivery')->nullable()->index();
            $table->timestamp('actual_delivery')->nullable();
            $table->enum('status', ['pending', 'in_transit', 'delivered', 'delayed', 'exception'])->default('pending')->index();
            $table->text('origin_address');
            $table->text('destination_address');
            $table->jsonb('tracking_history')->nullable();
            $table->jsonb('carrier_details')->nullable();
            $table->decimal('weight', 10, 3)->nullable();
            $table->jsonb('dimensions')->nullable();
            $table->jsonb('items')->nullable();
            $table->text('notes')->nullable();
            $table->jsonb('metadata')->nullable();
            $table->foreignUuid('created_by')->references('id')->on('users');
            $table->foreignUuid('updated_by')->nullable()->references('id')->on('users');
            $table->timestamps();

            $table->index(['carrier', 'status']);
            $table->index(['tracking_number', 'status']);
            $table->index(['status', 'estimated_delivery']);
            $table->index(['carrier', 'tracking_number'])->where('status', 'in_transit');
        });

        DB::statement("COMMENT ON TABLE shipments IS 'Shipping and logistics tracking'");
        DB::statement("COMMENT ON COLUMN shipments.tracking_history IS 'Array of tracking updates'");
    }

    public function down(): void
    {
        Schema::dropIfExists('shipments');
    }
};
''',
    'database/migrations/2024_01_01_000008_create_quality_controls_table.php': '''<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('quality_controls', function (Blueprint $table) {
            $table->uuid('id')->primary()->default(DB::raw('gen_random_uuid()'));
            $table->foreignUuid('order_id')->references('id')->on('orders')->onDelete('cascade')->index();
            $table->foreignUuid('inspector_id')->references('id')->on('users')->onDelete('restrict');
            $table->timestamp('inspection_date')->default(DB::raw('CURRENT_TIMESTAMP'))->index();
            $table->enum('status', ['pending', 'passed', 'failed', 'needs_review'])->default('pending')->index();
            $table->jsonb('checklist')->nullable();
            $table->jsonb('findings')->nullable();
            $table->jsonb('images')->nullable();
            $table->text('remarks')->nullable();
            $table->text('action_required')->nullable();
            $table->decimal('passing_score', 5, 2)->nullable();
            $table->decimal('actual_score', 5, 2)->nullable();
            $table->jsonb('metadata')->nullable();
            $table->timestamps();

            $table->index(['order_id', 'status']);
            $table->index(['inspector_id', 'status']);
            $table->index(['status', 'inspection_date']);
            $table->index(['order_id', 'status'])->where('status', 'pending');
        });

        DB::statement("COMMENT ON TABLE quality_controls IS 'Quality control inspections for orders'");
        DB::statement("COMMENT ON COLUMN quality_controls.images IS 'Array of QC photo paths'");
    }

    public function down(): void
    {
        Schema::dropIfExists('quality_controls');
    }
};
''',
    'database/migrations/2024_01_01_000009_create_suppliers_table.php': '''<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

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
''',
    'database/migrations/2024_01_01_000010_create_currencies_table.php': '''<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('currencies', function (Blueprint $table) {
            $table->uuid('id')->primary()->default(DB::raw('gen_random_uuid()'));
            $table->string('code', 3)->unique()->index();
            $table->string('name')->unique();
            $table->string('symbol')->nullable();
            $table->decimal('rate_to_usd', 15, 6)->default(1.000000);
            $table->decimal('rate_to_base', 15, 6)->default(1.000000);
            $table->boolean('is_base')->default(false)->index();
            $table->boolean('is_active')->default(true)->index();
            $table->timestamp('rate_updated_at')->nullable();
            $table->jsonb('metadata')->nullable();
            $table->timestamps();

            $table->index(['code', 'is_active']);
        });

        DB::table('currencies')->insert([
            [
                'id' => DB::raw('gen_random_uuid()'),
                'code' => 'USD',
                'name' => 'US Dollar',
                'symbol' => '$',
                'rate_to_usd' => 1.000000,
                'rate_to_base' => 1.000000,
                'is_base' => true,
                'is_active' => true,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'id' => DB::raw('gen_random_uuid()'),
                'code' => 'EUR',
                'name' => 'Euro',
                'symbol' => '€',
                'rate_to_usd' => 1.180000,
                'rate_to_base' => 1.180000,
                'is_base' => false,
                'is_active' => true,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'id' => DB::raw('gen_random_uuid()'),
                'code' => 'GBP',
                'name' => 'British Pound',
                'symbol' => '£',
                'rate_to_usd' => 1.380000,
                'rate_to_base' => 1.380000,
                'is_base' => false,
                'is_active' => true,
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);

        DB::statement("COMMENT ON TABLE currencies IS 'Currency exchange rates and configuration'");
        DB::statement("COMMENT ON COLUMN currencies.rate_to_usd IS 'Exchange rate relative to USD'");
    }

    public function down(): void
    {
        Schema::dropIfExists('currencies');
    }
};
''',
    'database/migrations/2024_01_01_000011_create_audit_logs_table.php': '''<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('audit_logs', function (Blueprint $table) {
            $table->uuid('id')->primary()->default(DB::raw('gen_random_uuid()'));
            $table->uuidMorphs('auditable');
            $table->foreignUuid('user_id')->nullable()->references('id')->on('users')->onDelete('set null')->index();
            $table->string('event')->index();
            $table->string('ip_address')->nullable();
            $table->string('user_agent')->nullable();
            $table->jsonb('old_values')->nullable();
            $table->jsonb('new_values')->nullable();
            $table->jsonb('context')->nullable();
            $table->timestamps();

            $table->index(['auditable_type', 'auditable_id']);
            $table->index(['user_id', 'event']);
            $table->index(['created_at', 'event']);
            $table->index(['auditable_type', 'auditable_id', 'created_at'])->where('created_at', '>', now()->subDays(30));
        });

        DB::statement("COMMENT ON TABLE audit_logs IS 'System audit trail for all operations'");
        DB::statement("COMMENT ON COLUMN audit_logs.event IS 'Action performed: created, updated, deleted, status_updated'");
    }

    public function down(): void
    {
        Schema::dropIfExists('audit_logs');
    }
};
''',
    'database/migrations/2024_01_01_000012_create_system_settings_table.php': '''<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('system_settings', function (Blueprint $table) {
            $table->uuid('id')->primary()->default(DB::raw('gen_random_uuid()'));
            $table->string('group')->default('general')->index();
            $table->string('key')->unique()->index();
            $table->text('value')->nullable();
            $table->enum('type', ['string', 'integer', 'boolean', 'array', 'json'])->default('string');
            $table->text('description')->nullable();
            $table->boolean('is_public')->default(false)->index();
            $table->boolean('is_encrypted')->default(false);
            $table->jsonb('metadata')->nullable();
            $table->timestamps();

            $table->index(['group', 'key']);
            $table->index(['is_public', 'group']);
        });

        DB::table('system_settings')->insert([
            [
                'id' => DB::raw('gen_random_uuid()'),
                'group' => 'general',
                'key' => 'company_name',
                'value' => 'Excellence Shopping Hub',
                'type' => 'string',
                'description' => 'Company name displayed throughout the system',
                'is_public' => true,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'id' => DB::raw('gen_random_uuid()'),
                'group' => 'general',
                'key' => 'company_email',
                'value' => 'info@excellencehub.com',
                'type' => 'string',
                'description' => 'Primary company email address',
                'is_public' => true,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'id' => DB::raw('gen_random_uuid()'),
                'group' => 'general',
                'key' => 'base_currency',
                'value' => 'USD',
                'type' => 'string',
                'description' => 'Base currency for all transactions',
                'is_public' => true,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'id' => DB::raw('gen_random_uuid()'),
                'group' => 'orders',
                'key' => 'default_commission_rate',
                'value' => '5.00',
                'type' => 'string',
                'description' => 'Default commission rate for orders',
                'is_public' => false,
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);

        DB::statement("COMMENT ON TABLE system_settings IS 'System-wide configuration and settings'");
    }

    public function down(): void
    {
        Schema::dropIfExists('system_settings');
    }
};
''',
    'database/migrations/2024_01_01_000013_create_database_functions.php': '''<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\File;

return new class extends Migration
{
    public function up(): void
    {
        DB::statement('CREATE EXTENSION IF NOT EXISTS "uuid-ossp"');
        DB::statement('CREATE EXTENSION IF NOT EXISTS "pgcrypto"');
        DB::statement('CREATE EXTENSION IF NOT EXISTS "btree_gin"');
        DB::statement('CREATE EXTENSION IF NOT EXISTS "btree_gist"');

        $sql = File::get(__DIR__ . '/2024_01_01_000013_create_database_functions.sql');
        DB::unprepared($sql);
    }

    public function down(): void
    {
        DB::statement("DROP FUNCTION IF EXISTS get_dashboard_kpis() CASCADE");
        DB::statement("DROP FUNCTION IF EXISTS get_revenue_trend(DATE, DATE, TEXT) CASCADE");
        DB::statement("DROP FUNCTION IF EXISTS search_clients(TEXT) CASCADE");
        DB::statement("DROP FUNCTION IF EXISTS log_audit_trail() CASCADE");
        DB::statement("DROP FUNCTION IF EXISTS create_invoice_on_delivery() CASCADE");
        DB::statement("DROP FUNCTION IF EXISTS generate_order_number() CASCADE");
        DB::statement("DROP FUNCTION IF EXISTS calculate_order_total() CASCADE");
        DB::statement("DROP FUNCTION IF EXISTS update_client_stats() CASCADE");
        DB::statement("DROP FUNCTION IF EXISTS get_client_lifetime_value(UUID) CASCADE");
    }
};
''',
    'database/migrations/2024_01_01_000013_create_database_functions.sql': '''-- Create extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";
CREATE EXTENSION IF NOT EXISTS "btree_gin";
CREATE EXTENSION IF NOT EXISTS "btree_gist";

-- Function: Update client statistics
CREATE OR REPLACE FUNCTION update_client_stats()
RETURNS TRIGGER AS $$
BEGIN
    UPDATE clients
    SET
        total_orders = (
            SELECT COUNT(*)
            FROM orders
            WHERE client_id = NEW.client_id
            AND status = 'delivered'
        ),
        total_spent = (
            SELECT COALESCE(SUM(total_amount), 0)
            FROM orders
            WHERE client_id = NEW.client_id
            AND status = 'delivered'
        ),
        last_order_date = (
            SELECT MAX(created_at)
            FROM orders
            WHERE client_id = NEW.client_id
            AND status = 'delivered'
        )
    WHERE id = NEW.client_id;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_client_stats_after_order
AFTER INSERT OR UPDATE OF status ON orders
FOR EACH ROW
WHEN (NEW.status = 'delivered')
EXECUTE FUNCTION update_client_stats();

-- Function: Calculate order totals
CREATE OR REPLACE FUNCTION calculate_order_total()
RETURNS TRIGGER AS $$
DECLARE
    v_subtotal DECIMAL(15,2);
BEGIN
    SELECT COALESCE(SUM(quantity * unit_price), 0)
    INTO v_subtotal
    FROM order_items
    WHERE order_id = NEW.order_id;

    UPDATE orders
    SET
        subtotal = v_subtotal,
        total_amount = v_subtotal +
                      COALESCE(shipping_cost, 0) +
                      COALESCE(customs_duty, 0) +
                      COALESCE(service_fee, 0) +
                      COALESCE(tax, 0) -
                      COALESCE(discount, 0),
        amount_in_base_currency = (v_subtotal +
                                  COALESCE(shipping_cost, 0) +
                                  COALESCE(customs_duty, 0) +
                                  COALESCE(service_fee, 0) +
                                  COALESCE(tax, 0) -
                                  COALESCE(discount, 0)) * exchange_rate
    WHERE id = NEW.order_id;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER calculate_order_total_after_item_change
AFTER INSERT OR UPDATE OR DELETE ON order_items
FOR EACH ROW
EXECUTE FUNCTION calculate_order_total();

-- Function: Generate order number
CREATE OR REPLACE FUNCTION generate_order_number()
RETURNS TRIGGER AS $$
BEGIN
    NEW.order_number := 'ORD-' || TO_CHAR(NEW.created_at, 'YYYYMMDD') || '-' || UPPER(SUBSTRING(MD5(NEW.id::TEXT) FROM 1 FOR 6));
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER generate_order_number_before_insert
BEFORE INSERT ON orders
FOR EACH ROW
EXECUTE FUNCTION generate_order_number();

-- Function: Auto-create invoice on order delivery
CREATE OR REPLACE FUNCTION create_invoice_on_delivery()
RETURNS TRIGGER AS $$
DECLARE
    v_invoice_number TEXT;
BEGIN
    IF NEW.status = 'delivered' AND OLD.status != 'delivered' THEN
        v_invoice_number := 'INV-' || TO_CHAR(NEW.created_at, 'YYYYMMDD') || '-' || UPPER(SUBSTRING(MD5(NEW.id::TEXT) FROM 1 FOR 6));

        INSERT INTO invoices (
            id,
            invoice_number,
            order_id,
            client_id,
            invoice_date,
            due_date,
            subtotal,
            tax,
            total_amount,
            status,
            currency_code,
            exchange_rate,
            billing_address,
            shipping_address,
            created_by,
            updated_by,
            created_at,
            updated_at
        )
        SELECT
            gen_random_uuid(),
            v_invoice_number,
            NEW.id,
            NEW.client_id,
            NEW.created_at,
            NEW.created_at + INTERVAL '30 days',
            NEW.subtotal,
            NEW.tax,
            NEW.total_amount,
            'sent',
            NEW.currency_code,
            NEW.exchange_rate,
            c.billing_address,
            c.shipping_address,
            NEW.created_by,
            NEW.updated_by,
            NOW(),
            NOW()
        FROM clients c
        WHERE c.id = NEW.client_id;
    END IF;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER create_invoice_on_delivery_trigger
AFTER UPDATE ON orders
FOR EACH ROW
EXECUTE FUNCTION create_invoice_on_delivery();

-- Function: Log audit trail
CREATE OR REPLACE FUNCTION log_audit_trail()
RETURNS TRIGGER AS $$
DECLARE
    v_old_values JSONB;
    v_new_values JSONB;
BEGIN
    IF TG_OP = 'INSERT' THEN
        v_old_values := NULL;
        v_new_values := to_jsonb(NEW);
    ELSIF TG_OP = 'UPDATE' THEN
        v_old_values := to_jsonb(OLD);
        v_new_values := to_jsonb(NEW);
    ELSIF TG_OP = 'DELETE' THEN
        v_old_values := to_jsonb(OLD);
        v_new_values := NULL;
    END IF;

    INSERT INTO audit_logs (
        id,
        auditable_type,
        auditable_id,
        user_id,
        event,
        old_values,
        new_values,
        created_at,
        updated_at
    ) VALUES (
        gen_random_uuid(),
        TG_TABLE_NAME,
        COALESCE(NEW.id, OLD.id),
        COALESCE(NEW.updated_by, NEW.created_by, OLD.updated_by, OLD.created_by, NULL),
        LOWER(TG_OP),
        v_old_values,
        v_new_values,
        NOW(),
        NOW()
    );

    RETURN COALESCE(NEW, OLD);
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER audit_clients
AFTER INSERT OR UPDATE OR DELETE ON clients
FOR EACH ROW EXECUTE FUNCTION log_audit_trail();

CREATE TRIGGER audit_orders
AFTER INSERT OR UPDATE OR DELETE ON orders
FOR EACH ROW EXECUTE FUNCTION log_audit_trail();

CREATE TRIGGER audit_products
AFTER INSERT OR UPDATE OR DELETE ON products
FOR EACH ROW EXECUTE FUNCTION log_audit_trail();

-- Function: Get monthly revenue
CREATE OR REPLACE FUNCTION get_monthly_revenue(
    p_year INTEGER,
    p_month INTEGER
)
RETURNS TABLE (
    day INTEGER,
    revenue DECIMAL(15,2),
    orders_count BIGINT,
    average_order_value DECIMAL(15,2)
) AS $$
BEGIN
    RETURN QUERY
    SELECT
        EXTRACT(DAY FROM order_date)::INTEGER,
        COALESCE(SUM(total_amount), 0)::DECIMAL(15,2),
        COUNT(*)::BIGINT,
        COALESCE(AVG(total_amount), 0)::DECIMAL(15,2)
    FROM orders
    WHERE status = 'delivered'
        AND EXTRACT(YEAR FROM order_date) = p_year
        AND EXTRACT(MONTH FROM order_date) = p_month
    GROUP BY EXTRACT(DAY FROM order_date)
    ORDER BY EXTRACT(DAY FROM order_date);
END;
$$ LANGUAGE plpgsql;

-- Function: Get client lifetime value
CREATE OR REPLACE FUNCTION get_client_lifetime_value(
    p_client_id UUID
)
RETURNS TABLE (
    total_orders BIGINT,
    total_spent DECIMAL(15,2),
    average_order DECIMAL(15,2),
    days_since_last_order INTEGER,
    total_products_purchased INTEGER
) AS $$
BEGIN
    RETURN QUERY
    SELECT
        COUNT(*)::BIGINT,
        COALESCE(SUM(total_amount), 0)::DECIMAL(15,2),
        COALESCE(AVG(total_amount), 0)::DECIMAL(15,2),
        EXTRACT(DAY FROM NOW() - MAX(order_date))::INTEGER,
        COALESCE(SUM(oi.quantity), 0)::INTEGER
    FROM orders o
    LEFT JOIN order_items oi ON oi.order_id = o.id
    WHERE o.client_id = p_client_id
        AND o.status = 'delivered';
END;
$$ LANGUAGE plpgsql;
''',
}

for rel, content in migrations.items():
    path = root / rel
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(textwrap.dedent(content).lstrip(), encoding='utf-8')

seeders = {
    'database/seeders/UserSeeder.php': '''<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        $users = [
            [
                'name' => 'Admin User',
                'email' => 'admin@excellence.com',
                'password' => Hash::make('password123'),
                'role' => 'admin',
                'is_active' => true,
            ],
            [
                'name' => 'Operations Manager',
                'email' => 'ops@excellence.com',
                'password' => Hash::make('password123'),
                'role' => 'manager',
                'is_active' => true,
            ],
            [
                'name' => 'Sales Staff',
                'email' => 'sales@excellence.com',
                'password' => Hash::make('password123'),
                'role' => 'staff',
                'is_active' => true,
            ],
        ];

        foreach ($users as $user) {
            User::create($user);
        }

        User::factory(10)->create();
    }
}
''',
    'database/seeders/ClientSeeder.php': '''<?php

namespace Database\Seeders;

use App\Models\Client;
use Illuminate\Database\Seeder;

class ClientSeeder extends Seeder
{
    public function run(): void
    {
        Client::factory(30)->create([
            'client_type' => 'B2B',
            'status' => 'active',
            'total_spent' => fake()->randomFloat(2, 1000, 50000),
            'total_orders' => fake()->numberBetween(1, 50),
        ]);

        Client::factory(50)->create([
            'client_type' => 'B2C',
            'status' => 'active',
            'total_spent' => fake()->randomFloat(2, 100, 10000),
            'total_orders' => fake()->numberBetween(1, 20),
        ]);

        Client::factory(20)->create([
            'status' => 'inactive',
        ]);

        $testClients = [
            [
                'client_code' => 'CLI-TEST-001',
                'company_name' => 'Test B2B Company',
                'contact_person' => 'John Doe',
                'email' => 'testb2b@example.com',
                'phone' => '+1234567890',
                'billing_address' => '123 Business St, City, Country',
                'shipping_address' => '123 Business St, City, Country',
                'client_type' => 'B2B',
                'status' => 'active',
                'total_spent' => 25000.00,
                'total_orders' => 15,
            ],
            [
                'client_code' => 'CLI-TEST-002',
                'company_name' => null,
                'contact_person' => 'Jane Smith',
                'email' => 'testb2c@example.com',
                'phone' => '+9876543210',
                'billing_address' => '456 Home Ave, City, Country',
                'shipping_address' => '456 Home Ave, City, Country',
                'client_type' => 'B2C',
                'status' => 'active',
                'total_spent' => 3500.00,
                'total_orders' => 8,
            ],
        ];

        foreach ($testClients as $client) {
            Client::create($client);
        }
    }
}
''',
    'database/seeders/ProductSeeder.php': '''<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Product;
use Illuminate\Database\Seeder;

class ProductSeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
            ['name' => 'Electronics', 'slug' => 'electronics'],
            ['name' => 'Clothing', 'slug' => 'clothing'],
            ['name' => 'Home & Garden', 'slug' => 'home-garden'],
            ['name' => 'Books', 'slug' => 'books'],
            ['name' => 'Sports', 'slug' => 'sports'],
        ];

        foreach ($categories as $category) {
            Category::create($category);
        }

        Product::factory(50)->create();

        $testProducts = [
            [
                'sku' => 'PROD-001',
                'name' => 'Smartphone X Pro',
                'slug' => 'smartphone-x-pro',
                'description' => 'Latest flagship smartphone with advanced features',
                'cost_price' => 500.00,
                'selling_price' => 799.99,
                'stock_quantity' => 100,
                'category_id' => Category::where('slug', 'electronics')->first()->id,
            ],
            [
                'sku' => 'PROD-002',
                'name' => 'Wireless Headphones',
                'slug' => 'wireless-headphones',
                'description' => 'Premium noise-canceling wireless headphones',
                'cost_price' => 80.00,
                'selling_price' => 149.99,
                'stock_quantity' => 200,
                'category_id' => Category::where('slug', 'electronics')->first()->id,
            ],
            [
                'sku' => 'PROD-003',
                'name' => 'Casual T-Shirt',
                'slug' => 'casual-t-shirt',
                'description' => 'Comfortable cotton t-shirt for everyday wear',
                'cost_price' => 10.00,
                'selling_price' => 24.99,
                'stock_quantity' => 500,
                'category_id' => Category::where('slug', 'clothing')->first()->id,
            ],
        ];

        foreach ($testProducts as $product) {
            Product::create($product);
        }
    }
}
''',
    'database/seeders/OrderSeeder.php': '''<?php

namespace Database\Seeders;

use App\Models\Client;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use Illuminate\Database\Seeder;

class OrderSeeder extends Seeder
{
    public function run(): void
    {
        $clients = Client::where('status', 'active')->get();
        $products = Product::where('status', 'active')->get();

        for ($i = 0; $i < 100; $i++) {
            $client = $clients->random();
            $orderDate = fake()->dateTimeBetween('-6 months', 'now');

            $order = Order::create([
                'id' => fake()->uuid(),
                'client_id' => $client->id,
                'order_date' => $orderDate,
                'status' => fake()->randomElement(['pending', 'sourcing', 'purchasing', 'quality_control', 'shipping', 'delivered', 'cancelled']),
                'payment_status' => fake()->randomElement(['pending', 'paid', 'partial']),
                'shipping_method' => fake()->randomElement(['Standard', 'Express', 'Premium']),
                'currency_code' => 'USD',
                'exchange_rate' => 1.0000,
                'created_by' => '1',
                'updated_by' => '1',
                'created_at' => $orderDate,
                'updated_at' => $orderDate,
            ]);

            $numItems = fake()->numberBetween(2, 5);
            $subtotal = 0;

            for ($j = 0; $j < $numItems; $j++) {
                $product = $products->random();
                $quantity = fake()->numberBetween(1, 5);
                $unitPrice = $product->selling_price ?? fake()->randomFloat(2, 10, 500);
                $totalPrice = $quantity * $unitPrice;
                $subtotal += $totalPrice;

                OrderItem::create([
                    'id' => fake()->uuid(),
                    'order_id' => $order->id,
                    'product_id' => $product->id,
                    'product_name' => $product->name,
                    'sku' => $product->sku,
                    'quantity' => $quantity,
                    'unit_price' => $unitPrice,
                    'total_price' => $totalPrice,
                    'created_at' => $orderDate,
                    'updated_at' => $orderDate,
                ]);
            }

            $order->update([
                'subtotal' => $subtotal,
                'shipping_cost' => fake()->randomFloat(2, 5, 50),
                'customs_duty' => fake()->randomFloat(2, 0, 100),
                'service_fee' => fake()->randomFloat(2, 0, 50),
                'tax' => $subtotal * 0.10,
                'discount' => fake()->randomFloat(2, 0, 50),
                'total_amount' => $subtotal + fake()->randomFloat(2, 5, 50) + ($subtotal * 0.10),
            ]);
        }
    }
}
''',
    'database/seeders/DatabaseSeeder.php': '''<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $this->call([
            UserSeeder::class,
            ClientSeeder::class,
            ProductSeeder::class,
            OrderSeeder::class,
            SettingsSeeder::class,
        ]);
    }
}
''',
    'database/seeders/SettingsSeeder.php': '''<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class SettingsSeeder extends Seeder
{
    public function run(): void
    {
        DB::table('system_settings')->insert([
            [
                'group' => 'general',
                'key' => 'company_name',
                'value' => 'Excellence Shopping Hub',
                'type' => 'string',
                'description' => 'Company name displayed throughout the system',
                'is_public' => true,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'group' => 'general',
                'key' => 'company_email',
                'value' => 'info@excellencehub.com',
                'type' => 'string',
                'description' => 'Primary company email address',
                'is_public' => true,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'group' => 'orders',
                'key' => 'default_commission_rate',
                'value' => '5.00',
                'type' => 'string',
                'description' => 'Default commission rate for orders',
                'is_public' => false,
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);
    }
}
''',
}

for rel, content in seeders.items():
    path = root / rel
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(textwrap.dedent(content).lstrip(), encoding='utf-8')

factories = {
    'database/factories/ClientFactory.php': '''<?php

namespace Database\Factories;

use App\Models\Client;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

class ClientFactory extends Factory
{
    protected $model = Client::class;

    public function definition(): array
    {
        return [
            'client_code' => 'CLI-' . Str::upper(Str::random(8)),
            'company_name' => $this->faker->optional(0.7)->company(),
            'contact_person' => $this->faker->name(),
            'email' => $this->faker->unique()->safeEmail(),
            'phone' => $this->faker->phoneNumber(),
            'alternate_phone' => $this->faker->optional()->phoneNumber(),
            'billing_address' => $this->faker->address(),
            'shipping_address' => $this->faker->address(),
            'client_type' => $this->faker->randomElement(['B2B', 'B2C']),
            'status' => $this->faker->randomElement(['active', 'inactive', 'suspended']),
            'preferences' => [
                'communication_channel' => $this->faker->randomElement(['email', 'phone', 'whatsapp']),
                'preferred_currency' => $this->faker->randomElement(['USD', 'EUR', 'GBP']),
                'marketing_consent' => $this->faker->boolean(),
            ],
            'metadata' => [
                'source' => $this->faker->randomElement(['referral', 'website', 'social_media', 'email_campaign']),
                'industry' => $this->faker->word(),
                'employee_count' => $this->faker->numberBetween(1, 500),
            ],
            'total_spent' => $this->faker->randomFloat(2, 0, 50000),
            'total_orders' => $this->faker->numberBetween(0, 50),
            'last_order_date' => $this->faker->optional()->dateTimeBetween('-1 year', 'now'),
            'notes' => $this->faker->optional()->sentence(),
            'created_at' => $this->faker->dateTimeBetween('-2 years', 'now'),
            'updated_at' => $this->faker->dateTimeBetween('-1 year', 'now'),
        ];
    }
}
''',
    'database/factories/ProductFactory.php': '''<?php

namespace Database\Factories;

use App\Models\Product;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

class ProductFactory extends Factory
{
    protected $model = Product::class;

    public function definition(): array
    {
        $name = $this->faker->unique()->words(3, true);
        $costPrice = $this->faker->randomFloat(2, 5, 500);
        $markup = $this->faker->randomFloat(2, 1.2, 2.5);

        return [
            'sku' => 'SKU-' . Str::upper(Str::random(8)),
            'name' => $name,
            'slug' => Str::slug($name),
            'description' => $this->faker->paragraphs(3, true),
            'specifications' => [
                'brand' => $this->faker->company(),
                'model' => $this->faker->bothify('Model-###'),
                'color' => $this->faker->colorName(),
                'material' => $this->faker->word(),
            ],
            'cost_price' => $costPrice,
            'selling_price' => $costPrice * $markup,
            'weight' => $this->faker->randomFloat(3, 0.1, 10),
            'dimensions' => [
                'length' => $this->faker->randomFloat(2, 1, 50),
                'width' => $this->faker->randomFloat(2, 1, 50),
                'height' => $this->faker->randomFloat(2, 1, 50),
                'unit' => 'cm',
            ],
            'images' => [
                $this->faker->imageUrl(640, 480, 'product'),
                $this->faker->imageUrl(640, 480, 'product'),
            ],
            'variants' => [
                ['name' => 'Size', 'options' => ['S', 'M', 'L', 'XL']],
                ['name' => 'Color', 'options' => ['Red', 'Blue', 'Green', 'Black']],
            ],
            'metadata' => [
                'rating' => $this->faker->randomFloat(1, 3, 5),
                'reviews_count' => $this->faker->numberBetween(0, 100),
            ],
            'stock_quantity' => $this->faker->numberBetween(0, 1000),
            'min_stock_level' => $this->faker->numberBetween(5, 50),
            'status' => $this->faker->randomElement(['active', 'inactive', 'discontinued']),
            'created_at' => $this->faker->dateTimeBetween('-2 years', 'now'),
            'updated_at' => $this->faker->dateTimeBetween('-1 year', 'now'),
        ];
    }
}
''',
    'database/factories/UserFactory.php': '''<?php

namespace Database\Factories;

use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

class UserFactory extends Factory
{
    protected $model = User::class;

    public function definition(): array
    {
        return [
            'name' => $this->faker->name(),
            'email' => $this->faker->unique()->safeEmail(),
            'email_verified_at' => now(),
            'password' => bcrypt('password123'),
            'role' => $this->faker->randomElement(['admin', 'manager', 'staff']),
            'phone' => $this->faker->phoneNumber(),
            'avatar' => null,
            'preferences' => ['theme' => 'light'],
            'permissions' => [],
            'is_active' => true,
            'created_at' => now(),
            'updated_at' => now(),
        ];
    }
}
''',
    'database/factories/OrderFactory.php': '''<?php

namespace Database\Factories;

use App\Models\Order;
use Illuminate\Database\Eloquent\Factories\Factory;

class OrderFactory extends Factory
{
    protected $model = Order::class;

    public function definition(): array
    {
        return [
            'order_number' => 'ORD-' . $this->faker->unique()->numerify('######'),
            'client_id' => null,
            'order_date' => now(),
            'status' => $this->faker->randomElement(['pending', 'sourcing', 'purchasing', 'quality_control', 'shipping', 'delivered', 'cancelled']),
            'payment_status' => $this->faker->randomElement(['pending', 'partial', 'paid', 'refunded']),
            'subtotal' => $this->faker->randomFloat(2, 10, 5000),
            'shipping_cost' => $this->faker->randomFloat(2, 0, 100),
            'tax' => $this->faker->randomFloat(2, 0, 200),
            'total_amount' => $this->faker->randomFloat(2, 10, 6000),
            'currency_code' => 'USD',
            'exchange_rate' => 1.0000,
            'created_by' => '1',
            'updated_by' => '1',
        ];
    }
}
''',
}

for rel, content in factories.items():
    path = root / rel
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(textwrap.dedent(content).lstrip(), encoding='utf-8')

(root / 'database/queries').mkdir(parents=True, exist_ok=True)
(root / 'database/queries/optimization.sql').write_text(textwrap.dedent('''
-- Create composite indexes for performance
CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_orders_client_date
ON orders (client_id, order_date DESC)
WHERE status = 'delivered';

CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_orders_status_date
ON orders (status, order_date DESC);

CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_order_items_order_product
ON order_items (order_id, product_id);

CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_clients_search
ON clients USING gin (
    to_tsvector('english',
        COALESCE(company_name, '') || ' ' ||
        COALESCE(contact_person, '') || ' ' ||
        COALESCE(email, '')
    )
);

CREATE OR REPLACE FUNCTION search_clients(search_term TEXT)
RETURNS TABLE (
    id UUID,
    client_code TEXT,
    company_name TEXT,
    contact_person TEXT,
    email TEXT,
    relevance REAL
) AS $$
BEGIN
    RETURN QUERY
    SELECT
        c.id,
        c.client_code,
        c.company_name,
        c.contact_person,
        c.email,
        ts_rank(to_tsvector('english',
            COALESCE(c.company_name, '') || ' ' ||
            COALESCE(c.contact_person, '') || ' ' ||
            COALESCE(c.email, '')
        ), plainto_tsquery('english', search_term)) AS relevance
    FROM clients c
    WHERE
        to_tsvector('english',
            COALESCE(c.company_name, '') || ' ' ||
            COALESCE(c.contact_person, '') || ' ' ||
            COALESCE(c.email, '')
        ) @@ plainto_tsquery('english', search_term)
        AND c.status = 'active'
    ORDER BY relevance DESC
    LIMIT 20;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION get_revenue_trend(
    start_date DATE,
    end_date DATE,
    period_type TEXT DEFAULT 'daily'
)
RETURNS TABLE (
    period TEXT,
    total_revenue DECIMAL(15,2),
    order_count BIGINT,
    avg_order_value DECIMAL(15,2)
) AS $$
BEGIN
    IF period_type = 'daily' THEN
        RETURN QUERY
        SELECT
            TO_CHAR(order_date, 'YYYY-MM-DD') AS period,
            COALESCE(SUM(total_amount), 0)::DECIMAL(15,2),
            COUNT(*)::BIGINT,
            COALESCE(AVG(total_amount), 0)::DECIMAL(15,2)
        FROM orders
        WHERE status = 'delivered'
            AND order_date::DATE BETWEEN start_date AND end_date
        GROUP BY TO_CHAR(order_date, 'YYYY-MM-DD')
        ORDER BY TO_CHAR(order_date, 'YYYY-MM-DD');
    ELSIF period_type = 'weekly' THEN
        RETURN QUERY
        SELECT
            TO_CHAR(DATE_TRUNC('week', order_date), 'YYYY-MM-DD') AS period,
            COALESCE(SUM(total_amount), 0)::DECIMAL(15,2),
            COUNT(*)::BIGINT,
            COALESCE(AVG(total_amount), 0)::DECIMAL(15,2)
        FROM orders
        WHERE status = 'delivered'
            AND order_date::DATE BETWEEN start_date AND end_date
        GROUP BY DATE_TRUNC('week', order_date)
        ORDER BY DATE_TRUNC('week', order_date);
    ELSE
        RETURN QUERY
        SELECT
            TO_CHAR(DATE_TRUNC('month', order_date), 'YYYY-MM') AS period,
            COALESCE(SUM(total_amount), 0)::DECIMAL(15,2),
            COUNT(*)::BIGINT,
            COALESCE(AVG(total_amount), 0)::DECIMAL(15,2)
        FROM orders
        WHERE status = 'delivered'
            AND order_date::DATE BETWEEN start_date AND end_date
        GROUP BY DATE_TRUNC('month', order_date)
        ORDER BY DATE_TRUNC('month', order_date);
    END IF;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION get_dashboard_kpis()
RETURNS TABLE (
    total_revenue_today DECIMAL(15,2),
    total_revenue_this_month DECIMAL(15,2),
    total_revenue_this_year DECIMAL(15,2),
    active_orders_count BIGINT,
    new_clients_today BIGINT,
    total_clients BIGINT,
    average_order_value DECIMAL(15,2),
    conversion_rate DECIMAL(5,2)
) AS $$
BEGIN
    RETURN QUERY
    SELECT
        COALESCE(SUM(CASE WHEN order_date::DATE = CURRENT_DATE THEN total_amount END), 0)::DECIMAL(15,2),
        COALESCE(SUM(CASE WHEN DATE_TRUNC('month', order_date) = DATE_TRUNC('month', CURRENT_DATE) THEN total_amount END), 0)::DECIMAL(15,2),
        COALESCE(SUM(CASE WHEN DATE_TRUNC('year', order_date) = DATE_TRUNC('year', CURRENT_DATE) THEN total_amount END), 0)::DECIMAL(15,2),
        COUNT(CASE WHEN status NOT IN ('delivered', 'cancelled') THEN 1 END)::BIGINT,
        COUNT(CASE WHEN created_at::DATE = CURRENT_DATE THEN 1 END)::BIGINT,
        COUNT(*)::BIGINT,
        COALESCE(AVG(total_amount), 0)::DECIMAL(15,2),
        0.00::DECIMAL(5,2)
    FROM orders
    WHERE status = 'delivered';
END;
$$ LANGUAGE plpgsql;
''').lstrip(), encoding='utf-8')

print('Database layer implementation written.')
