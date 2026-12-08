// src/features/users/hooks/useUserDetails.ts
import { useState, useEffect } from 'react';
import { userService } from '../services/userService';
import type { User } from '../types/user.types';

interface UseUserDetailsReturn {
  user: User | null;
  loading: boolean;
  error: string | null;
}

export function useUserDetails(userId: string | undefined): UseUserDetailsReturn {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Avoid running the fetch call if the route param is missing
    if (!userId) return;

    async function loadUserDetails() {
      try {
        setLoading(true);
        setError(null); // Reset state errors on ID change
        const data = await userService.getUserById(userId);
        setUser(data);
      } catch (err: any) {
        setError(err.message || 'Could not load user data');
      } finally {
        setLoading(false);
      }
    }

    loadUserDetails();
  }, [userId]); // Re-run whenever the user navigates to a different user ID

  return { user, loading, error };
}
