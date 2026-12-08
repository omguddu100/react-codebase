import type { User } from '../types/user.types';

const BASE_URL = 'https://jsonplaceholder.typicode.com';

export const userService = {
  getAllUsers: async (): Promise<User[]> => {
    const response = await fetch(`${BASE_URL}/users`);
    if (!response.ok) {
      throw new Error('Failed to fetch users');
    }
    return response.json();
  },

  // 🆕 New single item fetcher
  getUserById: async (userId: string | number): Promise<User> => {
    const response = await fetch(`${BASE_URL}/users/${userId}`);
    if (!response.ok) {
      throw new Error(`Failed to fetch user details for ID: ${userId}`);
    }
    return response.json();
  }
  
};
