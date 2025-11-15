import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCreateNoteMutation } from '../store/notesApi';
import Form from './Form';
import styles from './Form.module.scss';

export default function CreateNotePage() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [createNote, { isLoading }] = useCreateNoteMutation();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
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
      <Form onSubmit={handleSubmit}>
        <div className={styles.field}>
          <input
            className={styles.input}
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>
        <div className={styles.field}>
          <textarea
            className={styles.input}
            placeholder="Content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={10}
            required
          />
        </div>
        <button className={styles.button} type="submit" disabled={isLoading}>
          {isLoading ? 'Creating...' : 'Create Note'}
        </button>
      </Form>
    </div>
  );
}