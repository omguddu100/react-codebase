import React, { lazy ,Suspense} from 'react';
import { Routes, Route, Navigate, BrowserRouter } from 'react-router-dom';
import { AppLayout } from '../components/AppLayout';

// Clean imports made possible by the Barrel Pattern (index.ts)
//import { UserList, UserDetail } from '../features/users';
// Clean, absolute-style import from anywhere in the app
import {  UserDetail } from '@/features/users';
const UserList = lazy(() => 
    import('@/features/users').then((module) => ({ default: module.UserList }))
);

import TodoPage from '@/features/todo/indexpage';

import { ProductRoutes } from '@/features/product/ProductRoutes';
import { PublicLayout } from '@/features/auth/components/PublicLayout';
import { Login } from '@/features/auth/components/Login';
import { Signup } from '@/features/auth/components/Signup';

//import { ProductList } from '@/features/product';
// const ProductList = lazy(() => 
//     import('@/features/product').then((module) => ({ default: module.ProductList }))
// );


export const AppRoutes: React.FC = () => {
    return (
        <BrowserRouter>
           <Suspense fallback={<div>Loading...</div>}>
            <Routes>
                <Route element={<PublicLayout />}>
                    <Route path="/" element={<Navigate to="/login" replace />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/signup" element={<Signup />} />
                </Route>
                {/* Root Wrapper Layout */}
                <Route element={<AppLayout />}>
                    
                    <Route path="/users" element={<UserList />} />
                    <Route path="/todos" element={<TodoPage />} />
                    <Route path="/user-details/:id" element={<UserDetail />} />
                    {/* <Route path="/product" element={<ProductLayout />} >
                        <Route index element={<ProductList />} />
                        <Route path="create" element={<ProductCreate />} />
                    </Route> */}
                    <Route path="/product/*" element={<ProductRoutes />} />
                </Route>
            </Routes>
            </Suspense>
        </BrowserRouter>
    );
};