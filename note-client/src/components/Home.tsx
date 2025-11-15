import { Link } from 'react-router-dom';
import { useAppSelector } from '../store/hooks';

export default function Home() {
  const { user, isAuthenticated } = useAppSelector(state => state.auth);

  if (isAuthenticated && user) {
    return (
      <div>
        <h1>Welcome, {user.name}!</h1>
        <p>You are logged in as {user.email}</p>
      </div>
    );
  }

  return (
    <div>
      <p>Welcome to your note-taking app</p>
      <div>
        <Link to="/auth/login">Login</Link> | <Link to="/auth/register">Register</Link>
      </div>
    </div>
  );
}