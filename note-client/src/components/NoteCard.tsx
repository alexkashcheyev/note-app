import type { Note } from '../store/notesApi';
import styles from './NoteCard.module.scss';

interface NoteCardProps {
  note: Note;
  onEdit: (note: Note) => void;
  onDelete: (id: number) => void;
}

export default function NoteCard({ note, onEdit, onDelete }: NoteCardProps) {
  return (
    <div className={styles.noteCard}>
      <h3>{note.title}</h3>
      <p>{note.content.substring(0, 150)}{note.content.length > 150 ? '...' : ''}</p>
      <small>Created: {new Date(note.created_at).toLocaleDateString()}</small>
      <div className={styles.actions}>
        <button className={styles.editButton} onClick={() => onEdit(note)}>
          Edit
        </button>
        <button className={styles.deleteButton} onClick={() => onDelete(note.id)}>
          Delete
        </button>
      </div>
    </div>
  );
}