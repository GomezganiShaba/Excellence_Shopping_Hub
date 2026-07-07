<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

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

            // Hierarchical query support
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
