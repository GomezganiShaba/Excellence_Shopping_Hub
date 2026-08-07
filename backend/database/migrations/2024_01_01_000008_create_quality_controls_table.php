<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('quality_controls', function (Blueprint $table) {
            $table->uuid('id')->primary()->default(DB::raw('gen_random_uuid()'));
            $table->foreignUuid('order_id')
                  ->references('id')
                  ->on('orders')
                  ->onDelete('cascade')
                  ->index();
            $table->foreignUuid('inspector_id')
                  ->references('id')
                  ->on('users')
                  ->onDelete('restrict');
            $table->timestamp('inspection_date')->default(DB::raw('CURRENT_TIMESTAMP'))->index();
            $table->enum('status', ['pending', 'passed', 'failed', 'needs_review'])
                  ->default('pending')
                  ->index();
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

            // Partial index for pending inspections
            $table->index(['order_id', 'status'], 'quality_controls_pending_status_idx')->where('status', 'pending');
        });

        DB::statement("COMMENT ON TABLE quality_controls IS 'Quality control inspections for orders'");
        DB::statement("COMMENT ON COLUMN quality_controls.images IS 'Array of QC photo paths'");
    }

    public function down(): void
    {
        Schema::dropIfExists('quality_controls');
    }
};