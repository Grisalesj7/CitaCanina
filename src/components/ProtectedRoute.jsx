import { Navigate } from 'react-router-dom';
import { auth } from '../firebase/config';

export default function ProtectedRoute({ children }) {
  // Verificamos si hay un usuario logueado
  const user = auth.currentUser;
  
  if (!user) {
    // Si no hay usuario, mandamos al Login
    return <Navigate to="/" />;
  }

  // Si hay usuario, mostramos el Dashboard (children)
  return children;
}