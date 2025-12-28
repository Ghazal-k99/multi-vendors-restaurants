import { useState } from 'react';
import { useAuthStore } from '../../auth/store/auth';
import { LogInModal } from '../../auth/components/restaurant-login-popup';

export function ProtectedRoute({ children }) {
  const isLoggedIn = useAuthStore(state => state.isLoggedIn);
  const [showLogin, setShowLogin] = useState(!isLoggedIn);

  return (
    <>
      {!isLoggedIn && (
        <LogInModal
          show={showLogin}
          handleClose={() => setShowLogin(false)}
        />
      )}

      {isLoggedIn && children}
    </>
  );
}
