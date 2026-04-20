import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const CatchAllRoute = () => {
  const { isAuthenticated } = useAuth();
  return <Navigate to={isAuthenticated ? '/' : '/login'} replace />;
};

export default CatchAllRoute;
