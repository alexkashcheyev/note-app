import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppSelector } from '../store/hooks';
import { useGetNotesQuery, useDeleteNoteMutation } from '../store/notesApi';
import type { Note } from '../store/notesApi';
import NoteCard from './NoteCard';
import ConfirmModal from './ConfirmModal';
import styles from './Home.module.scss';

export default function Home() {
  const { user, isAuthenticated } = useAppSelector(state => state.auth);
  const { data: notes, isLoading, error } = useGetNotesQuery(undefined, {
    skip: !isAuthenticated,
  });
  const navigate = useNavigate();
  const [deleteNote] = useDeleteNoteMutation();
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [noteToDelete, setNoteToDelete] = useState<number | null>(null);

  const handleEdit = (note: Note) => {
    // TODO: Navigate to edit page
    console.log('Edit note:', note);
  };

  const handleDelete = (id: number) => {
    setNoteToDelete(id);
    setDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    if (noteToDelete) {
      try {
        await deleteNote(noteToDelete).unwrap();
        setDeleteModalOpen(false);
        setNoteToDelete(null);
      } catch (err) {
        console.error('Failed to delete note:', err);
      }
    }
  };

  const cancelDelete = () => {
    setDeleteModalOpen(false);
    setNoteToDelete(null);
  };

  if (isAuthenticated && user) {
    const latestNotes = notes?.slice(0, 10) || [];

    return (
      <div className={styles.container}>
        {isLoading ? (
          <p>Loading notes...</p>
        ) : error ? (
          <p>Error loading notes</p>
        ) : latestNotes.length > 0 ? (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h2>Your Latest Notes</h2>
              <button className={styles.addButton} onClick={() => navigate('/notes/create')}>Add Note</button>
            </div>
            {latestNotes.map((note) => (
              <NoteCard
                key={note.id}
                note={note}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </div>
        ) : (
          <div className={styles.emptyState}>
            <h2>No Notes Yet</h2>
            <p>You haven't created any notes yet. Start by creating your first note!</p>
            <button className={styles.addButton} onClick={() => navigate('/notes/create')}>Add Note</button>
          </div>
        )}
        <ConfirmModal
          isOpen={deleteModalOpen}
          title="Delete Note"
          message="Are you sure you want to delete this note? This action cannot be undone."
          onConfirm={confirmDelete}
          onCancel={cancelDelete}
        />
      </div>
    );
  }

  return (
    <div className={styles.welcomeContainer}>
      <p>Welcome to your note-taking app</p>
      <div>
        <Link to="/auth/login">Login</Link> | <Link to="/auth/register">Register</Link>
      </div>
    </div>
  );
}