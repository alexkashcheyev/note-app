import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { configureStore } from '@reduxjs/toolkit';
import { vi, expect, describe, it, beforeEach } from 'vitest';
import LoginPage from '../LoginPage';
import { authApi } from '../../store/authApi';
import authReducer from '../../store/authSlice';

const mockLogin = vi.fn(() => ({
  unwrap: vi.fn().mockResolvedValue({ user: { id: 1 }, token: 'test-token' })
}));

const createMockStore = () => configureStore({
  reducer: {
    auth: authReducer,
    [authApi.reducerPath]: authApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(authApi.middleware),
});

const { useLoginMutation } = vi.hoisted(() => ({
  useLoginMutation: vi.fn(() => [mockLogin, { isLoading: false, error: undefined as undefined | { message: string } }]),
}));

vi.mock('../../store/authApi', () => ({
  authApi: {
    reducerPath: 'authApi',
    reducer: vi.fn(() => ({})),
    middleware: vi.fn(() => (next: (action: unknown) => unknown) => (action: unknown) => next(action)),
    endpoints: {},
  },
  useLoginMutation,
}));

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

describe('LoginPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders login form', () => {
    renderWithProviders(<LoginPage />);
    
    expect(screen.getByRole('heading', { name: 'Login' })).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Email')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Password')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Login' })).toBeInTheDocument();
  });

  it('submits form with email and password', async () => {
    renderWithProviders(<LoginPage />);
    
    fireEvent.change(screen.getByPlaceholderText('Email'), { target: { value: 'test@example.com' } });
    fireEvent.change(screen.getByPlaceholderText('Password'), { target: { value: 'password' } });
    fireEvent.click(screen.getByRole('button', { name: 'Login' }));

    await waitFor(() => {
      expect(mockLogin).toHaveBeenCalledWith({
        email: 'test@example.com',
        password: 'password',
      });
    });
  });

  it('handles successful login', async () => {
    renderWithProviders(<LoginPage />);
    
    fireEvent.change(screen.getByPlaceholderText('Email'), { target: { value: 'test@example.com' } });
    fireEvent.change(screen.getByPlaceholderText('Password'), { target: { value: 'password' } });
    fireEvent.click(screen.getByRole('button', { name: 'Login' }));

    await waitFor(() => {
      expect(mockLogin).toHaveBeenCalled();
    });
  });

  it('handles login error', async () => {
    const mockLoginError = vi.fn(() => ({
      unwrap: vi.fn().mockRejectedValue({ message: 'Invalid credentials' })
    }));
    
    useLoginMutation.mockReturnValue([mockLoginError, { isLoading: false, error: { message: 'Invalid credentials' } } as { isLoading: boolean; error: { message: string } }]);
    
    renderWithProviders(<LoginPage />);
    
    fireEvent.change(screen.getByPlaceholderText('Email'), { target: { value: 'wrong@example.com' } });
    fireEvent.change(screen.getByPlaceholderText('Password'), { target: { value: 'wrongpassword' } });
    fireEvent.click(screen.getByRole('button', { name: 'Login' }));

    await waitFor(() => {
      expect(screen.getByText('Login failed')).toBeInTheDocument();
    });
  });
});