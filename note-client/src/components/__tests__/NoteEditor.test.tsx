import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi, expect, describe, it } from 'vitest';
import NoteEditor from '../NoteEditor';

describe('NoteEditor', () => {
  it('renders empty form by default', () => {
    const mockOnSubmit = vi.fn();

    render(
      <NoteEditor
        onSubmit={mockOnSubmit}
        submitButtonText="Submit"
      />
    );

    expect(screen.getByPlaceholderText('Title')).toHaveValue('');
    expect(screen.getByPlaceholderText('Content')).toHaveValue('');
    expect(screen.getByRole('button', { name: 'Submit' })).toBeInTheDocument();
  });

  it('renders with initial values', () => {
    const mockOnSubmit = vi.fn();

    render(
      <NoteEditor
        initialTitle="Test Title"
        initialContent="Test Content"
        onSubmit={mockOnSubmit}
        submitButtonText="Update"
      />
    );

    expect(screen.getByPlaceholderText('Title')).toHaveValue('Test Title');
    expect(screen.getByPlaceholderText('Content')).toHaveValue('Test Content');
  });

  it('submits form with entered values', async () => {
    const user = userEvent.setup();
    const mockOnSubmit = vi.fn().mockResolvedValue(undefined);

    render(
      <NoteEditor
        onSubmit={mockOnSubmit}
        submitButtonText="Create"
      />
    );

    await user.type(screen.getByPlaceholderText('Title'), 'New Title');
    await user.type(screen.getByPlaceholderText('Content'), 'New Content');
    await user.click(screen.getByRole('button', { name: 'Create' }));

    expect(mockOnSubmit).toHaveBeenCalledWith('New Title', 'New Content');
  });

  it('shows loading state', () => {
    const mockOnSubmit = vi.fn();

    render(
      <NoteEditor
        onSubmit={mockOnSubmit}
        submitButtonText="Submit"
        isLoading={true}
      />
    );

    expect(screen.getByRole('button')).toBeDisabled();
  });
});