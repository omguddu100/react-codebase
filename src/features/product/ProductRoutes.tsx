// src/features/product/routes/ProductRoutes.tsx (or src/features/product/ProductRoutes.tsx)
import React, { lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import { ProductLayout } from './components/ProductLayout';
// import { ProductList } from './components/productList';

// Lazy load child pages
const ProductList = lazy(() => 
    import('./components/productList').then((m) => ({ default: m.ProductList }))
);


const ProductCreate = lazy(() => 
    import('./components/ProductCreate').then((m) => ({ default: m.ProductCreate }))
);

export const ProductRoutes: React.FC = () => {
    return (
        <Routes>
            <Route element={<ProductLayout />}>
                {/* Matches "/product" */}
                <Route index element={<ProductList />} />
                {/* Matches "/product/create" */}
                <Route path="create" element={<ProductCreate />} />
                {/* Matches "/product/123" */}
              
            </Route>
        </Routes>
    );
};
