import { Link } from 'react-router-dom';
import { useAppSelector, useAppDispatch } from '../store/hooks';
import { useLogoutMutation } from '../store/authApi';
import { logout } from '../store/authSlice';

export default function Home() {
  const { user, isAuthenticated } = useAppSelector(state => state.auth);
  const dispatch = useAppDispatch();
  const [logoutMutation] = useLogoutMutation();

  const handleLogout = async () => {
    try {
      await logoutMutation().unwrap();
    } catch (err) {
      console.error('Logout failed:', err);
    } finally {
      dispatch(logout());
    }
  };

  if (isAuthenticated && user) {
    return (
      <div>
        <h1>Welcome, {user.name}!</h1>
        <p>You are logged in as {user.email}</p>
        <button onClick={handleLogout}>Logout</button>
      </div>
    );
  }

  return (
    <div>
      <h1>Notes App</h1>
      <p>Welcome to your note-taking app</p>
      <div>
        <Link to="/auth/login">Login</Link> | <Link to="/auth/register">Register</Link>
      </div>
    </div>
  );
}