import { render, screen } from '@testing-library/react';
import { waitFor } from '@testing-library/dom';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { configureStore } from '@reduxjs/toolkit';
import { vi, expect, describe, it, beforeEach } from 'vitest';
import CreateNotePage from '../CreateNotePage';
import { notesApi } from '../../store/notesApi';
import authReducer from '../../store/authSlice';

const mockCreateNote = vi.fn(() => ({
  unwrap: vi.fn().mockResolvedValue({ id: 1, title: 'Test Note', content: 'Test content' })
}));

const { useCreateNoteMutation } = vi.hoisted(() => ({
  useCreateNoteMutation: vi.fn(() => [mockCreateNote, { isLoading: false }]),
}));

vi.mock('../../store/notesApi', () => ({
  notesApi: {
    reducerPath: 'notesApi',
    reducer: vi.fn(() => ({})),
    middleware: vi.fn(() => (next: (action: unknown) => unknown) => (action: unknown) => next(action)),
    endpoints: {},
  },
  useCreateNoteMutation,
}));

const createMockStore = () => configureStore({
  reducer: {
    auth: authReducer,
    [notesApi.reducerPath]: notesApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(notesApi.middleware),
});

const renderWithProviders = (component: React.ReactElement) => {
  const store = createMockStore();
  return render(
    <Provider store={store}>
      <BrowserRouter>
        {component}
      </BrowserRouter>
    </Provider>
  );
};

describe('CreateNotePage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders create note form', () => {
    renderWithProviders(<CreateNotePage />);
    
    expect(screen.getByRole('heading', { name: 'Create Note' })).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Title')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Content')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Create Note' })).toBeInTheDocument();
  });

  it('submits form with title and content', async () => {
    const user = userEvent.setup();
    renderWithProviders(<CreateNotePage />);
    
    await user.type(screen.getByPlaceholderText('Title'), 'Test Note');
    await user.type(screen.getByPlaceholderText('Content'), 'Test content');
    await user.click(screen.getByRole('button', { name: 'Create Note' }));

    await waitFor(() => {
      expect(mockCreateNote).toHaveBeenCalledWith({
        title: 'Test Note',
        content: 'Test content',
      });
    });
  });

  it('shows loading state when creating note', () => {
    useCreateNoteMutation.mockReturnValue([mockCreateNote, { isLoading: true }]);
    
    renderWithProviders(<CreateNotePage />);
    
    expect(screen.getByRole('button', { name: 'Creating...' })).toBeInTheDocument();
    expect(screen.getByRole('button')).toBeDisabled();
  });
});