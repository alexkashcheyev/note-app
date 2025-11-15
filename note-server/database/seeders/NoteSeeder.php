<?php

namespace Database\Seeders;

use App\Models\Note;
use App\Models\User;
use Illuminate\Database\Seeder;

class NoteSeeder extends Seeder
{
    public function run(): void
    {
        if (Note::count() > 0) {
            return;
        }

        $testUser = User::where('email', 'test@example.com')->first();
        if (!$testUser) {
            return;
        }

        $notes = [
            ['title' => 'Meeting Notes', 'content' => 'Discussed project timeline and deliverables'],
            ['title' => 'Shopping List', 'content' => 'Milk, bread, eggs, coffee, bananas'],
            ['title' => 'Book Ideas', 'content' => 'Science fiction novel about time travel'],
            ['title' => 'Recipe', 'content' => 'Pasta with tomato sauce and basil'],
            ['title' => 'Travel Plans', 'content' => 'Visit Paris in spring, book hotel near Eiffel Tower'],
            ['title' => 'Workout Routine', 'content' => 'Monday: chest, Tuesday: back, Wednesday: legs'],
            ['title' => 'Project Ideas', 'content' => 'Build a mobile app for expense tracking'],
            ['title' => 'Daily Goals', 'content' => 'Read 30 minutes, exercise, call mom'],
            ['title' => 'Movie List', 'content' => 'Watch Inception, The Matrix, Interstellar'],
            ['title' => 'Learning Notes', 'content' => 'Laravel routing, middleware, and controllers']
        ];

        foreach ($notes as $note) {
            Note::create(array_merge($note, [
                'user_id' => $testUser->id
            ]));
        }
    }
}