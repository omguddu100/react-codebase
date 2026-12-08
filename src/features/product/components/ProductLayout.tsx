// src/features/product/components/ProductLayout.tsx
import React, { Suspense } from 'react';
import { Outlet,  NavLink } from 'react-router-dom';

export const ProductLayout: React.FC = () => {
    return (
        <div>
            {/* Shared Header / Sub-navigation for all Product pages */}
            <header style={{ marginBottom: '1rem', borderBottom: '1px solid #ccc', }}>
                <h2>Products Section</h2>
                <nav style={{ display: 'flex', gap: '1rem' }}>
                    <NavLink to="/product" end
                     style={({ isActive }) => ({
                            fontWeight: isActive ? 'bold' : 'normal',
                            color: isActive ? '#2563eb' : '#374151',
                            borderBottom: isActive ? '2px solid #2563eb' : 'none',
                        })} >All Products</NavLink>
                    <NavLink to="/product/create"  style={({ isActive }) => ({
                            fontWeight: isActive ? 'bold' : 'normal',
                            color: isActive ? '#2563eb' : '#374151',
                            borderBottom: isActive ? '2px solid #2563eb' : 'none',
                        })}>Add Product</NavLink>
                </nav>
            </header>

            {/* Child routes (ProductList, ProductCreate, ProductDetail) render here */}
            <Suspense  fallback={<div style={{ padding: '1rem', textAlign: 'center' }}>Loading product view...</div>}>
                <Outlet />
            </Suspense>
        </div>
    );
};
