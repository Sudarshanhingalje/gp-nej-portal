import { Navigate } from 'react-router-dom';
import { useUiStore } from '../../stores/uiStore';

export function ProtectedRoute({ children }) {
  const demoAdminUser = useUiStore((s) => s.demoAdminUser);

  if (!demoAdminUser) {
    return <Navigate to="/admin/login" replace />;
  }

  return children;
}
