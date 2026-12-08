import { api } from '../../../lib/axiosInstance';
import type { Product } from '../types/product.types';

export const productApi = {
    getAll: (): Promise<Product[]> => 
    api.get('/photos?_start=0&_limit=50'),
    //https://jsonplaceholder.typicode.com/photos?_start=0&_limit=50
};
