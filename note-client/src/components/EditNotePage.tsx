import { useNavigate, useParams } from 'react-router-dom';
import { useGetNotesQuery, useUpdateNoteMutation } from '../store/notesApi';
import NoteEditor from './NoteEditor';
import styles from './Form.module.scss';

export default function EditNotePage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: notes } = useGetNotesQuery();
  const [updateNote, { isLoading }] = useUpdateNoteMutation();
  
  const note = notes?.find(n => n.id === Number(id));

  const handleSubmit = async (title: string, content: string) => {
    if (!note) return;
    
    try {
      await updateNote({ id: note.id, title, content }).unwrap();
      navigate('/');
    } catch (err) {
      console.error('Failed to update note:', err);
    }
  };

  if (!note) {
    return <div>Note not found</div>;
  }

  return (
    <div>
      <h1 className={styles.pageTitle}>Edit Note</h1>
      <NoteEditor
        initialTitle={note.title}
        initialContent={note.content}
        onSubmit={handleSubmit}
        submitButtonText={isLoading ? 'Updating...' : 'Update Note'}
        isLoading={isLoading}
      />
    </div>
  );
}