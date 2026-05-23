<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Foundation\Testing\WithFaker;
use Tests\TestCase;

class StatusApiTest extends TestCase
{
    /**
     * Test the API status endpoint.
     */
    public function test_api_status_endpoint_returns_successful_response(): void
    {
        $response = $this->getJson('/api/status');

        $response->assertStatus(200)
                 ->assertJsonStructure([
                     'status',
                     'message',
                     'timestamp'
                 ])
                 ->assertJson([
                     'status' => 'success',
                     'message' => 'API is running'
                 ]);
    }
}
