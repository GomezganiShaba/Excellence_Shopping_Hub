<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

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
