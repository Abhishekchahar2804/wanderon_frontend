import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export const DashboardPage = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    await navigate('/login');
  };

  return (
    <div className="dashboard">
      <div className="card dashboard-card">
        <p className="eyebrow">Protected Page</p>
        <h1>Hello, {user?.name}</h1>
        <p>
          You are authenticated. This dashboard is accessible only after a
          successful login with a valid HTTP-only cookie session.
        </p>
        <div className="info-grid">
          <div>
            <span className="info-label">Email</span>
            <strong>{user?.email}</strong>
          </div>
          <div>
            <span className="info-label">User ID</span>
            <strong>{user?.id}</strong>
          </div>
        </div>
        <button className="primary-button" onClick={handleLogout} type="button">
          Logout
        </button>
      </div>
    </div>
  );
};

