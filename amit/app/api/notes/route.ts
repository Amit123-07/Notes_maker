import { NextRequest, NextResponse } from 'next/server';
import clientPromise from '@/lib/mongodb';
import { Note } from '@/types/note';

// GET - Fetch all notes
export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db('notesapp');
    const notes = await db.collection('notes').find({}).sort({ createdAt: -1 }).toArray();
    
    return NextResponse.json(notes);
  } catch (error) {
    console.error('Error fetching notes:', error);
    return NextResponse.json(
      { error: 'Failed to fetch notes' },
      { status: 500 }
    );
  }
}

// POST - Create a new note
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { title, content } = body;

    if (!title || !content) {
      return NextResponse.json(
        { error: 'Title and content are required' },
        { status: 400 }
      );
    }

    const client = await clientPromise;
    const db = client.db('notesapp');
    
    const note: Note = {
      title,
      content,
      createdAt: new Date().toISOString(),
    };

    const result = await db.collection('notes').insertOne(note);
    
    return NextResponse.json(
      { ...note, _id: result.insertedId.toString() },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error creating note:', error);
    return NextResponse.json(
      { error: 'Failed to create note' },
      { status: 500 }
    );
  }
}

