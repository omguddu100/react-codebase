import { configureStore } from '@reduxjs/toolkit';
import { todoSlice } from '../features/todo/context/todoReducer';



export const store = configureStore({
   reducer: {
       todos: todoSlice.reducer,
   },
});