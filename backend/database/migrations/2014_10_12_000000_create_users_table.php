<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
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
<<<<<<< HEAD
            $table->boolean('must_change_password')->default(false)->index();
=======
>>>>>>> 09465e87183d1438295740e1002a2606739bd01a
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