<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('login_histories', function (Blueprint $table) {
            $table->uuid('id')->primary()->default(DB::raw('gen_random_uuid()'));
            $table->foreignUuid('user_id')
                  ->nullable()
                  ->constrained('users')
                  ->nullOnDelete()
                  ->index();
            $table->string('email')->nullable()->index();
            $table->string('device_name')->nullable();
            $table->ipAddress('ip_address')->nullable()->index();
            $table->text('user_agent')->nullable();
            $table->boolean('was_successful')->default(false)->index();
            $table->timestamps();
        });

        DB::statement("COMMENT ON TABLE login_histories IS 'Authentication history for successful and failed sign-in attempts'");
        DB::statement("COMMENT ON COLUMN login_histories.was_successful IS 'If false, indicates a failed authentication attempt'");
    }

    public function down(): void
    {
        Schema::dropIfExists('login_histories');
    }
};
