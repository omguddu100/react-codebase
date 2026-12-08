import { useState, useEffect } from 'react';
//import { userService } from '../services/userService';
import type { User } from '../types/user.types';
import { userApi } from '../services/useApis';

// Explicitly type the hook's return object
interface UseUsersReturn {
  users: User[];
  loading: boolean;
  error: string | null;
}

export function useUsers(): UseUsersReturn {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadUsers() {
      try {
        setLoading(true);
       // const data = await userService.getAllUsers()
       const data = await userApi.getAll();

        setUsers(data);
      } catch (err: any) {
        setError(err.message || 'Something went wrong');
      } finally {
        setLoading(false);
      }
    }

    loadUsers();
  }, []);

  return { users, loading, error };
}
