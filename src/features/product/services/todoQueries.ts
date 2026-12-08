// 1. Centralized Query Keys for the Product feature
import { useQuery } from '@tanstack/react-query';
import { productApi } from './productApis';
export const productKeys = {
  all: ['products'] as const,
};

// 2. Fetch all products
export function useProductsQuery() {
  return useQuery({
    queryKey: productKeys.all,
    queryFn: productApi.getAll,
  });
}