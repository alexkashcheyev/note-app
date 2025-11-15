import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { configureStore } from '@reduxjs/toolkit';
import { vi, expect, describe, it, beforeEach } from 'vitest';
import EditNotePage from '../EditNotePage';
import { notesApi } from '../../store/notesApi';
import authReducer from '../../store/authSlice';

const mockNotes = [
  { id: 1, title: 'Test Note', content: 'Test content', created_at: '2024-01-01', updated_at: '2024-01-01' },
];

const mockUpdateNote = vi.fn(() => ({
  unwrap: vi.fn().mockResolvedValue(undefined)
}));

const { useGetNotesQuery, useUpdateNoteMutation } = vi.hoisted(() => ({
  useGetNotesQuery: vi.fn(() => ({ data: mockNotes })),
  useUpdateNoteMutation: vi.fn(() => [mockUpdateNote, { isLoading: false }]),
}));

vi.mock('../../store/notesApi', () => ({
  notesApi: {
    reducerPath: 'notesApi',
    reducer: vi.fn(() => ({})),
    middleware: vi.fn(() => (next: (action: unknown) => unknown) => (action: unknown) => next(action)),
    endpoints: {},
  },
  useGetNotesQuery,
  useUpdateNoteMutation,
}));

const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
    useParams: () => ({ id: '1' }),
  };
});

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

describe('EditNotePage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    useGetNotesQuery.mockReturnValue({ data: mockNotes });
    useUpdateNoteMutation.mockReturnValue([mockUpdateNote, { isLoading: false }]);
  });

  it('renders edit form with existing note data', () => {
    renderWithProviders(<EditNotePage />);

    expect(screen.getByRole('heading', { name: 'Edit Note' })).toBeInTheDocument();
    expect(screen.getByDisplayValue('Test Note')).toBeInTheDocument();
    expect(screen.getByDisplayValue('Test content')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Update Note' })).toBeInTheDocument();
  });

  it('shows not found when note does not exist', () => {
    useGetNotesQuery.mockReturnValue({ data: [] });
    
    renderWithProviders(<EditNotePage />);

    expect(screen.getByText('Note not found')).toBeInTheDocument();
  });

  it('submits updated note', async () => {
    const user = userEvent.setup();
    renderWithProviders(<EditNotePage />);

    const titleInput = screen.getByDisplayValue('Test Note');
    await user.clear(titleInput);
    await user.type(titleInput, 'Updated Title');
    await user.click(screen.getByRole('button', { name: 'Update Note' }));

    expect(mockUpdateNote).toHaveBeenCalledWith({
      id: 1,
      title: 'Updated Title',
      content: 'Test content',
    });
  });

  it('shows loading state', () => {
    useUpdateNoteMutation.mockReturnValue([mockUpdateNote, { isLoading: true }]);
    
    renderWithProviders(<EditNotePage />);

    expect(screen.getByRole('button', { name: 'Updating...' })).toBeInTheDocument();
    expect(screen.getByRole('button')).toBeDisabled();
  });
});