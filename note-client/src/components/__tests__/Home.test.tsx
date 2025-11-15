import { render, screen, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { configureStore } from '@reduxjs/toolkit';
import { vi, expect, describe, it, beforeEach } from 'vitest';
import Home from '../Home';
import { notesApi } from '../../store/notesApi';

const mockNotes = [
  { id: 1, title: 'Test Note 1', content: 'Content 1', created_at: '2024-01-01', updated_at: '2024-01-01' },
  { id: 2, title: 'Test Note 2', content: 'Content 2', created_at: '2024-01-02', updated_at: '2024-01-02' },
];

const { useGetNotesQuery } = vi.hoisted(() => ({
  useGetNotesQuery: vi.fn(() => ({ data: mockNotes as typeof mockNotes | undefined, isLoading: false, error: null as null | { message: string } })),
}));

vi.mock('../../store/notesApi', () => ({
  notesApi: {
    reducerPath: 'notesApi',
    reducer: vi.fn(() => ({})),
    middleware: vi.fn(() => (next: (action: unknown) => unknown) => (action: unknown) => next(action)),
    endpoints: {},
  },
  useGetNotesQuery,
}));

const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

const createMockStore = (authState: { user: { id: number; name: string } | null; token: string | null; isAuthenticated: boolean } = { user: { id: 1, name: 'Test User' }, token: 'token', isAuthenticated: true }) => configureStore({
  reducer: {
    auth: () => authState,
    [notesApi.reducerPath]: notesApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(notesApi.middleware),
});

const renderWithProviders = (component: React.ReactElement, authState?: { user: { id: number; name: string } | null; token: string | null; isAuthenticated: boolean }) => {
  const store = createMockStore(authState);
  return render(
    <Provider store={store}>
      <BrowserRouter>
        {component}
      </BrowserRouter>
    </Provider>
  );
};

describe('Home', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('shows welcome message for unauthenticated users', () => {
    renderWithProviders(<Home />, { user: null, token: null, isAuthenticated: false });
    
    expect(screen.getByText('Welcome to your note-taking app')).toBeInTheDocument();
    expect(screen.getByText('Login')).toBeInTheDocument();
    expect(screen.getByText('Register')).toBeInTheDocument();
  });

  it('displays notes for authenticated users', () => {
    renderWithProviders(<Home />);
    
    expect(screen.getByText('Your Latest Notes')).toBeInTheDocument();
    expect(screen.getByText('Test Note 1')).toBeInTheDocument();
    expect(screen.getByText('Test Note 2')).toBeInTheDocument();
  });

  it('shows empty state when no notes exist', () => {
    useGetNotesQuery.mockReturnValue({ data: [], isLoading: false, error: null });
    
    renderWithProviders(<Home />);
    
    expect(screen.getByText('No Notes Yet')).toBeInTheDocument();
    expect(screen.getByText("You haven't created any notes yet. Start by creating your first note!")).toBeInTheDocument();
  });

  it('navigates to create note page when Add Note is clicked', () => {
    renderWithProviders(<Home />);
    
    fireEvent.click(screen.getByRole('button', { name: 'Add Note' }));
    
    expect(mockNavigate).toHaveBeenCalledWith('/notes/create');
  });

  it('shows loading state', () => {
    useGetNotesQuery.mockReturnValue({ data: undefined, isLoading: true, error: null });
    
    renderWithProviders(<Home />);
    
    expect(screen.getByText('Loading notes...')).toBeInTheDocument();
  });

  it('shows error state', () => {
    useGetNotesQuery.mockReturnValue({ data: undefined, isLoading: false, error: { message: 'Failed to load' } });
    
    renderWithProviders(<Home />);
    
    expect(screen.getByText('Error loading notes')).toBeInTheDocument();
  });
});