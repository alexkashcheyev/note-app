import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { configureStore } from '@reduxjs/toolkit';
import { vi, expect, describe, it, beforeEach } from 'vitest';
import RegisterPage from '../RegisterPage';
import { authApi } from '../../store/authApi';
import authReducer from '../../store/authSlice';

const mockRegister = vi.fn(() => ({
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

const { useRegisterMutation } = vi.hoisted(() => ({
  useRegisterMutation: vi.fn(() => [mockRegister, { isLoading: false, error: undefined as undefined | { message: string } }]),
}));

vi.mock('../../store/authApi', () => ({
  authApi: {
    reducerPath: 'authApi',
    reducer: vi.fn(() => ({})),
    middleware: vi.fn(() => (next: (action: unknown) => unknown) => (action: unknown) => next(action)),
    endpoints: {},
  },
  useRegisterMutation,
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

describe('RegisterPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders register form', () => {
    renderWithProviders(<RegisterPage />);
    
    expect(screen.getByRole('heading', { name: 'Register' })).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Name')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Email')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Password')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Register' })).toBeInTheDocument();
  });

  it('submits form with name, email and password', async () => {
    renderWithProviders(<RegisterPage />);
    
    fireEvent.change(screen.getByPlaceholderText('Name'), { target: { value: 'Test User' } });
    fireEvent.change(screen.getByPlaceholderText('Email'), { target: { value: 'test@example.com' } });
    fireEvent.change(screen.getByPlaceholderText('Password'), { target: { value: 'password' } });
    fireEvent.click(screen.getByRole('button', { name: 'Register' }));

    await waitFor(() => {
      expect(mockRegister).toHaveBeenCalledWith({
        name: 'Test User',
        email: 'test@example.com',
        password: 'password',
      });
    });
  });

  it('handles successful registration', async () => {
    renderWithProviders(<RegisterPage />);
    
    fireEvent.change(screen.getByPlaceholderText('Name'), { target: { value: 'Test User' } });
    fireEvent.change(screen.getByPlaceholderText('Email'), { target: { value: 'test@example.com' } });
    fireEvent.change(screen.getByPlaceholderText('Password'), { target: { value: 'password' } });
    fireEvent.click(screen.getByRole('button', { name: 'Register' }));

    await waitFor(() => {
      expect(mockRegister).toHaveBeenCalled();
    });
  });

  it('handles registration error', async () => {
    const mockRegisterError = vi.fn(() => ({
      unwrap: vi.fn().mockRejectedValue({ message: 'Email already exists' })
    }));
    
    useRegisterMutation.mockReturnValue([mockRegisterError, { isLoading: false, error: { message: 'Email already exists' } } as { isLoading: boolean; error: { message: string } }]);
    
    renderWithProviders(<RegisterPage />);
    
    fireEvent.change(screen.getByPlaceholderText('Name'), { target: { value: 'Test User' } });
    fireEvent.change(screen.getByPlaceholderText('Email'), { target: { value: 'existing@example.com' } });
    fireEvent.change(screen.getByPlaceholderText('Password'), { target: { value: 'password' } });
    fireEvent.click(screen.getByRole('button', { name: 'Register' }));

    await waitFor(() => {
      expect(screen.getByText('Registration failed')).toBeInTheDocument();
    });
  });
});