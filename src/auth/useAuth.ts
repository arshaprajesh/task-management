
import { useAuth0 } from '@auth0/auth0-react';
import type{ AuthUser } from '../types/auth';

export const useAuth = (): { user: AuthUser | null; isAuthenticated: boolean } => {
  const { user, isAuthenticated } = useAuth0();
  return {
    user: user
      ? {
          email: user.email!,
          name: user.name,
          sub: user.sub!,
          picture: user.picture,
        }
      : null,
    isAuthenticated,
  };
};