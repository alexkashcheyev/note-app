<?php

namespace Tests\Feature;

use App\Models\Note;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class NotesApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_can_list_notes()
    {
        Note::factory()->create(['title' => 'Test Note', 'content' => 'Test content']);

        $response = $this->getJson('/api/notes');

        $response->assertStatus(200)
                ->assertJsonCount(1)
                ->assertJsonFragment(['title' => 'Test Note']);
    }

    public function test_can_create_note()
    {
        $noteData = ['title' => 'New Note', 'content' => 'New content'];

        $response = $this->postJson('/api/notes', $noteData);

        $response->assertStatus(201)
                ->assertJsonFragment($noteData);
        $this->assertDatabaseHas('notes', $noteData);
    }

    public function test_can_show_note()
    {
        $note = Note::factory()->create(['title' => 'Show Note', 'content' => 'Show content']);

        $response = $this->getJson("/api/notes/{$note->id}");

        $response->assertStatus(200)
                ->assertJsonFragment(['title' => 'Show Note']);
    }

    public function test_can_update_note()
    {
        $note = Note::factory()->create();
        $updateData = ['title' => 'Updated Note', 'content' => 'Updated content'];

        $response = $this->putJson("/api/notes/{$note->id}", $updateData);

        $response->assertStatus(200)
                ->assertJsonFragment($updateData);
        $this->assertDatabaseHas('notes', $updateData);
    }

    public function test_can_delete_note()
    {
        $note = Note::factory()->create();

        $response = $this->deleteJson("/api/notes/{$note->id}");

        $response->assertStatus(200)
                ->assertJsonFragment(['message' => 'Note deleted']);
        $this->assertDatabaseMissing('notes', ['id' => $note->id]);
    }

    public function test_validation_fails_for_missing_fields()
    {
        $response = $this->postJson('/api/notes', []);

        $response->assertStatus(422)
                ->assertJsonValidationErrors(['title', 'content']);
    }
}