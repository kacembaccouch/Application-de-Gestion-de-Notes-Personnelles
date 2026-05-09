<?php

namespace App\Http\Controllers;

use App\Models\Note;
use Illuminate\Http\Request;
//controller de la gestion des notes pour gérer
// la création, la mise à jour, la suppression et l'affichage des notes
class NoteController extends Controller
{
    public function index(Request $request)
    {
        $notes = $request->user()->notes()->latest()->get();
        return response()->json($notes);
    }

    public function store(Request $request)
    {
        $request->validate([
            'title'    => 'required|string|max:100',
            'content'  => 'nullable|string',
            'priority' => 'required|in:Basse,Moyenne,Haute',
        ]);

        $note = $request->user()->notes()->create($request->only('title', 'content', 'priority'));
        return response()->json($note, 201);
    }

    public function update(Request $request, $id)
    {
        $note = $request->user()->notes()->findOrFail($id);

        $request->validate([
            'title'    => 'required|string|max:100',
            'content'  => 'nullable|string',
            'priority' => 'required|in:Basse,Moyenne,Haute',
        ]);

        $note->update($request->only('title', 'content', 'priority'));
        return response()->json($note);
    }

    public function destroy(Request $request, $id)
    {
        $note = $request->user()->notes()->findOrFail($id);
        $note->delete();
        return response()->json(['message' => 'Note deleted']);
    }
}