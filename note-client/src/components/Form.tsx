import type { ReactNode } from 'react';
import styles from './Form.module.scss';

interface FormProps {
  onSubmit: (e: React.FormEvent) => void;
  children: ReactNode;
}

export default function Form({ onSubmit, children }: FormProps) {
  return (
    <form className={styles.form} onSubmit={onSubmit}>
      {children}
    </form>
  );
}