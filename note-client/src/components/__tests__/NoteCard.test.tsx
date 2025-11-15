import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi, expect, describe, it } from 'vitest';
import NoteCard from '../NoteCard';
import type { Note } from '../../store/notesApi';

const mockNote: Note = {
  id: 1,
  title: 'Test Note',
  content: 'This is a test note content',
  created_at: '2024-01-01',
  updated_at: '2024-01-01',
};

describe('NoteCard', () => {
  it('renders note information', () => {
    const mockOnEdit = vi.fn();
    const mockOnDelete = vi.fn();

    render(<NoteCard note={mockNote} onEdit={mockOnEdit} onDelete={mockOnDelete} />);

    expect(screen.getByText('Test Note')).toBeInTheDocument();
    expect(screen.getByText('This is a test note content')).toBeInTheDocument();
    expect(screen.getByText((content, element) => {
      return element?.textContent === 'Created: 1/1/2024';
    })).toBeInTheDocument();
  });

  it('calls onEdit when edit button is clicked', async () => {
    const user = userEvent.setup();
    const mockOnEdit = vi.fn();
    const mockOnDelete = vi.fn();

    render(<NoteCard note={mockNote} onEdit={mockOnEdit} onDelete={mockOnDelete} />);

    await user.click(screen.getByRole('button', { name: 'Edit' }));

    expect(mockOnEdit).toHaveBeenCalledWith(mockNote);
  });

  it('calls onDelete when delete button is clicked', async () => {
    const user = userEvent.setup();
    const mockOnEdit = vi.fn();
    const mockOnDelete = vi.fn();

    render(<NoteCard note={mockNote} onEdit={mockOnEdit} onDelete={mockOnDelete} />);

    await user.click(screen.getByRole('button', { name: 'Delete' }));

    expect(mockOnDelete).toHaveBeenCalledWith(1);
  });

  it('truncates long content', () => {
    const longNote = {
      ...mockNote,
      content: 'A'.repeat(200),
    };
    const mockOnEdit = vi.fn();
    const mockOnDelete = vi.fn();

    render(<NoteCard note={longNote} onEdit={mockOnEdit} onDelete={mockOnDelete} />);

    expect(screen.getByText(/A{150}\.\.\.$/)).toBeInTheDocument();
  });
});