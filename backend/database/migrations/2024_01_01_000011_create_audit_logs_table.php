<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('audit_logs', function (Blueprint $table) {
            $table->uuid('id')->primary()->default(DB::raw('gen_random_uuid()'));
            $table->uuidMorphs('auditable');
            $table->foreignUuid('user_id')
                  ->nullable()
                  ->references('id')
                  ->on('users')
                  ->onDelete('set null')
                  ->index();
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

            // Partial index for recent logs
            $table->index(['auditable_type', 'auditable_id', 'created_at'])
                  ->where('created_at', '>', now()->subDays(30));
        });

        DB::statement("COMMENT ON TABLE audit_logs IS 'System audit trail for all operations'");
        DB::statement("COMMENT ON COLUMN audit_logs.event IS 'Action performed: created, updated, deleted, status_updated'");
    }

    public function down(): void
    {
        Schema::dropIfExists('audit_logs');
    }
};
