import { Link } from 'react-router-dom';
import { useAppSelector } from '../store/hooks';
import { useGetNotesQuery } from '../store/notesApi';
import styles from './Home.module.scss';

export default function Home() {
  const { user, isAuthenticated } = useAppSelector(state => state.auth);
  const { data: notes, isLoading, error } = useGetNotesQuery(undefined, {
    skip: !isAuthenticated,
  });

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
            <h2>Your Latest Notes</h2>
            {latestNotes.map((note) => (
              <div key={note.id} className={styles.noteCard}>
                <h3>{note.title}</h3>
                <p>{note.content.substring(0, 150)}{note.content.length > 150 ? '...' : ''}</p>
                <small>Created: {new Date(note.created_at).toLocaleDateString()}</small>
              </div>
            ))}
          </div>
        ) : (
          <div>
            <h2>No Notes Yet</h2>
            <p>You haven't created any notes yet. Start by creating your first note!</p>
          </div>
        )}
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