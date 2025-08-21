import { useAuth0 } from '@auth0/auth0-react';

export const Login = () => {
  const { loginWithRedirect } = useAuth0();

  const handleLogin = () => {
    loginWithRedirect({
      appState: {
        returnTo: '/dashboard' //  This tells Auth0 where to go after login
      }
    });
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="bg-white rounded shadow p-5 text-center" style={{ maxWidth: '400px', width: '100%' }}>
        <h2 className="mb-4">Welcome Back</h2>
        <p className="mb-4 text-muted">Sign in to access your dashboard</p>
        <button onClick={handleLogin} className="btn btn-primary w-100">
          Sign In with Auth0
        </button>
      </div>
    </div>
  );
};