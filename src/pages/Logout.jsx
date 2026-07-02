import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useDashboard } from '../context/DashboardContext';

const Logout = () => {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const { addNotification } = useDashboard();

  useEffect(() => {
    logout();
    addNotification("Instructor session signed out.");
    navigate('/login', { replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return null;
};

export default Logout;
