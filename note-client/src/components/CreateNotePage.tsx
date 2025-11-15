import { useNavigate } from 'react-router-dom';
import { useCreateNoteMutation } from '../store/notesApi';
import NoteEditor from './NoteEditor';
import styles from './Form.module.scss';

export default function CreateNotePage() {
  const [createNote, { isLoading }] = useCreateNoteMutation();
  const navigate = useNavigate();

  const handleSubmit = async (title: string, content: string) => {
    try {
      await createNote({ title, content }).unwrap();
      navigate('/');
    } catch (err) {
      console.error('Failed to create note:', err);
    }
  };

  return (
    <div>
      <h1 className={styles.pageTitle}>Create Note</h1>
      <NoteEditor
        onSubmit={handleSubmit}
        submitButtonText={isLoading ? 'Creating...' : 'Create Note'}
        isLoading={isLoading}
      />
    </div>
  );
}