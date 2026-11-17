<?php

use Illuminate\Database\Migrations\Migration;

return new class extends Migration
{
    public function up(): void
    {
        // The original users migration already creates the sessions table.
    }

    public function down(): void
    {
        // The original users migration handles dropping the sessions table.
    }
};
