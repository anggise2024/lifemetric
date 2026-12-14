<?php

namespace Tests\Feature;

use Illuminate\Database\QueryException;
use Illuminate\Support\Facades\DB;
use PDOException;
use Tests\TestCase;

class HealthTest extends TestCase
{
    public function test_health_reports_an_available_database(): void
    {
        $this->getJson('/api/v1/health')
            ->assertOk()
            ->assertExactJson(['status' => 'ok']);
    }

    public function test_health_reports_database_failures_without_exception_details(): void
    {
        DB::shouldReceive('connection->selectOne')
            ->once()
            ->with('select 1')
            ->andThrow(new QueryException('test', 'select 1', [], new PDOException('private details')));

        $this->getJson('/api/v1/health')
            ->assertStatus(503)
            ->assertExactJson(['status' => 'unavailable']);
    }
}
