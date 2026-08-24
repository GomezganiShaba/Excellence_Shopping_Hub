<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        $sql = file_get_contents(__DIR__ . '/2024_01_01_000013_create_database_functions.sql');
        DB::unprepared($sql);
    }

    public function down(): void
    {
        DB::unprepared("
            DROP TRIGGER IF EXISTS audit_clients ON clients;
            DROP TRIGGER IF EXISTS audit_orders ON orders;
            DROP TRIGGER IF EXISTS audit_products ON products;
            DROP TRIGGER IF EXISTS create_invoice_on_delivery_trigger ON orders;
            DROP TRIGGER IF EXISTS generate_order_number_before_insert ON orders;
            DROP TRIGGER IF EXISTS calculate_order_total_after_item_change ON order_items;
            DROP TRIGGER IF EXISTS update_client_stats_after_order ON orders;

            DROP FUNCTION IF EXISTS get_client_lifetime_value(UUID);
            DROP FUNCTION IF EXISTS get_monthly_revenue(INTEGER, INTEGER);
            DROP FUNCTION IF EXISTS log_audit_trail();
            DROP FUNCTION IF EXISTS create_invoice_on_delivery();
            DROP FUNCTION IF EXISTS generate_order_number();
            DROP FUNCTION IF EXISTS calculate_order_total();
            DROP FUNCTION IF EXISTS update_client_stats();
        ");
    }
};
