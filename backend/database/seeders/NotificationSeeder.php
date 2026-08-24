<?php

namespace Database\Seeders;

use App\Models\Notification;
use App\Models\User;
use Illuminate\Database\Seeder;

class NotificationSeeder extends Seeder
{
    public function run(): void
    {
        $admin = User::where('role', 'admin')->first();
        $adminId = $admin ? $admin->id : null;

        $notifications = [
            [
                'user_id' => $adminId,
                'type' => 'order',
                'title' => 'New Order Placed',
                'message' => 'New Order #ORD-2026-0892 received from Client Apex Global.',
                'is_read' => false,
                'link' => '/orders',
                'created_at' => now()->subMinutes(12),
            ],
            [
                'user_id' => $adminId,
                'type' => 'inventory',
                'title' => 'Low Stock Alert',
                'message' => 'Product Premium Wireless Headphones is running low (4 remaining).',
                'is_read' => false,
                'link' => '/orders',
                'created_at' => now()->subMinutes(45),
            ],
            [
                'user_id' => $adminId,
                'type' => 'payment',
                'title' => 'Payment Received',
                'message' => 'Payment of $1,450.00 confirmed for Invoice #INV-8831.',
                'is_read' => false,
                'link' => '/orders',
                'created_at' => now()->subHours(2),
            ],
            [
                'user_id' => $adminId,
                'type' => 'shipping',
                'title' => 'Order Delivered',
                'message' => 'Shipment #SHP-4019 delivered successfully.',
                'is_read' => true,
                'link' => '/orders',
                'created_at' => now()->subHours(5),
            ],
            [
                'user_id' => $adminId,
                'type' => 'user',
                'title' => 'New Staff Registered',
                'message' => 'User ops@excellencehub.com logged in from a new device.',
                'is_read' => true,
                'link' => '/settings',
                'created_at' => now()->subDay(),
            ],
        ];

        foreach ($notifications as $data) {
            Notification::create($data);
        }
    }
}
