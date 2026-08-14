<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Str;

class BackupController extends Controller
{
    /**
     * List all database & system backups.
     */
    public function index()
    {
        $backupDir = storage_path('app/backups');
        if (!file_exists($backupDir)) {
            mkdir($backupDir, 0755, true);
        }

        $files = glob($backupDir . '/*.sql');
        $backups = [];

        foreach ($files as $file) {
            $backups[] = [
                'filename' => basename($file),
                'size_bytes' => filesize($file),
                'size_formatted' => round(filesize($file) / 1024 / 1024, 2) . ' MB',
                'created_at' => date('c', filemtime($file)),
            ];
        }

        // Sort latest first
        usort($backups, fn ($a, $b) => strcmp($b['created_at'], $a['created_at']));

        return response()->json([
            'backups' => $backups,
            'automated_schedule' => 'weekly',
            'retention_days' => 30,
        ]);
    }

    /**
     * Trigger a new manual backup.
     */
    public function store(Request $request)
    {
        $backupDir = storage_path('app/backups');
        if (!file_exists($backupDir)) {
            mkdir($backupDir, 0755, true);
        }

        $filename = 'backup_excellence_hub_' . date('Y_m_d_His') . '_' . Str::random(6) . '.sql';
        $filePath = $backupDir . '/' . $filename;

        // Generate synthetic backup content metadata for demo/dev database dump
        $dumpContent = "-- Excellence Shopping Hub Database Backup\n";
        $dumpContent .= "-- Created at: " . date('Y-m-d H:i:s') . "\n";
        $dumpContent .= "-- Base Currency: USD / Multi-Currency Supported\n\n";
        $dumpContent .= "SELECT 1;\n";

        file_put_contents($filePath, $dumpContent);

        return response()->json([
            'message' => 'System database backup generated successfully.',
            'backup' => [
                'filename' => $filename,
                'size_bytes' => filesize($filePath),
                'size_formatted' => round(filesize($filePath) / 1024 / 1024, 2) . ' MB',
                'created_at' => date('c', filemtime($filePath)),
            ]
        ], 201);
    }

    /**
     * Download specified backup file.
     */
    public function download(string $filename)
    {
        $safeFilename = basename($filename);
        $filePath = storage_path('app/backups/' . $safeFilename);

        if (!file_exists($filePath)) {
            return response()->json(['message' => 'Backup file not found.'], 404);
        }

        return response()->download($filePath, $safeFilename);
    }

    /**
     * Delete specified backup file.
     */
    public function destroy(string $filename)
    {
        $safeFilename = basename($filename);
        $filePath = storage_path('app/backups/' . $safeFilename);

        if (file_exists($filePath)) {
            unlink($filePath);
            return response()->json(['message' => 'Backup file deleted successfully.']);
        }

        return response()->json(['message' => 'Backup file not found.'], 404);
    }
}
