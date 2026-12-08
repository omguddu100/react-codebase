import { api } from '../../../lib/axiosInstance';
import type { User } from '../types/user.types';

export const userApi = {
    getAll: (): Promise<User[]> => 
    api.get('/users'),
};
