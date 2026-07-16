<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Product;
use App\Models\Supplier;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class ProductSeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
            ['name' => 'Electronics', 'slug' => 'electronics', 'description' => 'Consumer electronics and accessories', 'is_active' => true],
            ['name' => 'Fashion', 'slug' => 'fashion', 'description' => 'Clothing and fashion accessories', 'is_active' => true],
            ['name' => 'Home & Living', 'slug' => 'home-living', 'description' => 'Home decor and household products', 'is_active' => true],
            ['name' => 'Health & Beauty', 'slug' => 'health-beauty', 'description' => 'Personal care and beauty products', 'is_active' => true],
            ['name' => 'Sports & Outdoors', 'slug' => 'sports-outdoors', 'description' => 'Sports and outdoor gear', 'is_active' => true],
        ];

        foreach ($categories as $category) {
            Category::firstOrCreate(
                ['slug' => $category['slug']],
                [
                    'name' => $category['name'],
                    'description' => $category['description'],
                    'icon' => 'box',
                    'color' => '#3b82f6',
                    'sort_order' => rand(1, 100),
                    'is_active' => $category['is_active'],
                ]
            );
        }

        $suppliers = [
            ['supplier_code' => 'SUP-001', 'company_name' => 'Global Traders Ltd', 'contact_person' => 'Alice Johnson', 'email' => 'sales@globaltraders.com', 'phone' => '+1-555-0101', 'address' => '12 Market Street', 'status' => 'active'],
            ['supplier_code' => 'SUP-002', 'company_name' => 'Northwind Supplies', 'contact_person' => 'Bob Lee', 'email' => 'ops@northwind.com', 'phone' => '+1-555-0102', 'address' => '45 Harbor Avenue', 'status' => 'active'],
            ['supplier_code' => 'SUP-003', 'company_name' => 'Summit Manufacturing', 'contact_person' => 'Clara Diaz', 'email' => 'support@summitmfg.com', 'phone' => '+1-555-0103', 'address' => '90 Industrial Road', 'status' => 'active'],
        ];

        foreach ($suppliers as $supplier) {
            Supplier::firstOrCreate(
                ['supplier_code' => $supplier['supplier_code']],
                [
                    'company_name' => $supplier['company_name'],
                    'contact_person' => $supplier['contact_person'],
                    'email' => $supplier['email'],
                    'phone' => $supplier['phone'],
                    'address' => $supplier['address'],
                    'payment_terms' => 'Net 30',
                    'status' => $supplier['status'],
                ]
            );
        }

        $categories = Category::where('is_active', true)->pluck('id');
        $suppliers = Supplier::where('status', 'active')->pluck('id');

        $sampleProducts = [
            ['name' => 'Wireless Headphones', 'sku' => 'SKU-WH-001', 'category' => 'Electronics', 'cost' => 49.99, 'selling' => 89.99],
            ['name' => 'Smart Watch', 'sku' => 'SKU-SW-002', 'category' => 'Electronics', 'cost' => 79.99, 'selling' => 149.99],
            ['name' => 'Classic Leather Jacket', 'sku' => 'SKU-LJ-003', 'category' => 'Fashion', 'cost' => 120.00, 'selling' => 199.99],
            ['name' => 'Ceramic Coffee Mug', 'sku' => 'SKU-CM-004', 'category' => 'Home & Living', 'cost' => 8.50, 'selling' => 16.99],
            ['name' => 'Vitamin C Serum', 'sku' => 'SKU-VS-005', 'category' => 'Health & Beauty', 'cost' => 18.75, 'selling' => 34.99],
            ['name' => 'Yoga Mat', 'sku' => 'SKU-YM-006', 'category' => 'Sports & Outdoors', 'cost' => 19.99, 'selling' => 39.99],
        ];

        foreach ($sampleProducts as $productData) {
            Product::updateOrCreate(
                ['sku' => $productData['sku']],
                [
                    'category_id' => $categories->random(),
                    'supplier_id' => $suppliers->random(),
                    'name' => $productData['name'],
                    'slug' => Str::slug($productData['name']),
                    'description' => 'High-quality product for commerce operations.',
                    'specifications' => ['material' => 'Premium', 'warranty' => '12 months'],
                    'cost_price' => $productData['cost'],
                    'selling_price' => $productData['selling'],
                    'weight' => rand(1, 10) / 10,
                    'dimensions' => ['length' => 10, 'width' => 10, 'height' => 5, 'unit' => 'cm'],
                    'images' => ['https://via.placeholder.com/640x480'],
                    'variants' => [['name' => 'Color', 'options' => ['Black', 'White']]],
                    'metadata' => ['source' => 'seed'],
                    'stock_quantity' => rand(10, 200),
                    'min_stock_level' => rand(5, 20),
                    'status' => 'active',
                ]
            );
        }

        for ($i = 1; $i <= 30; $i++) {
            Product::updateOrCreate(
                ['sku' => 'SKU-SEED-'.str_pad($i, 4, '0', STR_PAD_LEFT)],
                [
                    'category_id' => $categories->random(),
                    'supplier_id' => $suppliers->random(),
                    'name' => 'Seed Product '.$i,
                    'slug' => 'seed-product-'.$i,
                    'description' => 'Seeded product entry for testing.',
                    'specifications' => ['material' => 'Standard', 'warranty' => '12 months'],
                    'cost_price' => 10 + $i,
                    'selling_price' => 20 + $i,
                    'weight' => 0.5 + ($i * 0.01),
                    'dimensions' => ['length' => 10, 'width' => 10, 'height' => 5, 'unit' => 'cm'],
                    'images' => ['https://via.placeholder.com/640x480'],
                    'variants' => [['name' => 'Color', 'options' => ['Black', 'White']]],
                    'metadata' => ['source' => 'seed'],
                    'stock_quantity' => 50 + $i,
                    'min_stock_level' => 5,
                    'status' => 'active',
                ]
            );
        }
    }
}
