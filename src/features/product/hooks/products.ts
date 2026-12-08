import { productApi } from "../services/productApis";
import React, { useState } from 'react';

export function useProducts() {
    
    const [products, setProducts] = useState<any[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
  
    React.useEffect(() => {
      async function loadProducts() {
        try {
          setLoading(true);
          const data = await productApi.getAll();
          setProducts(data);
        } catch (error) {
          console.error('Error fetching products:', error);
        } finally {
          setLoading(false);
        }
      }
  
      loadProducts();
    }, []);
  
    return { products, loading };
  }