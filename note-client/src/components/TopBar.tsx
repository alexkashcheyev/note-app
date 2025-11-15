import { Link } from 'react-router-dom';
import { useAppSelector, useAppDispatch } from '../store/hooks';
import { useLogoutMutation } from '../store/authApi';
import { logout } from '../store/authSlice';
import styles from './TopBar.module.scss';

export default function TopBar() {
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

  return (
    <header className={styles.header}>
      <h1 className={styles.title}>Notes App</h1>
      <div className={styles.userSection}>
        {isAuthenticated && user ? (
          <>
            <span>Hello, {user.name}</span>
            <button className={styles.logoutButton} onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/auth/login">Login</Link>
            <Link to="/auth/register">Register</Link>
          </>
        )}
      </div>
    </header>
  );
}