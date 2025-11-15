import { useState } from 'react';
import Form from './Form';
import styles from './Form.module.scss';

interface NoteEditorProps {
  initialTitle?: string;
  initialContent?: string;
  onSubmit: (title: string, content: string) => Promise<void>;
  submitButtonText: string;
  isLoading?: boolean;
}

export default function NoteEditor({ 
  initialTitle = '', 
  initialContent = '', 
  onSubmit, 
  submitButtonText,
  isLoading = false 
}: NoteEditorProps) {
  const [title, setTitle] = useState(initialTitle);
  const [content, setContent] = useState(initialContent);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit(title, content);
  };

  return (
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
        {submitButtonText}
      </button>
    </Form>
  );
}