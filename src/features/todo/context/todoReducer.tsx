
import {createSlice} from '@reduxjs/toolkit'

const initialState = {list: [
    {
        id: 1,
        name: 'Learn React',
        completed: false,
    },
    {
        id: 2,
        name: 'JavaScript React',
        completed: false,
    }]
};

export const todoSlice = createSlice({
    name: 'todos',
    initialState,
    reducers: {    
        addTodo: (state, action) => {
            console.log('action.payload', action.payload);
            state.list.push({ id: Date.now(), name: action.payload.name, completed: false });
        },
        deleteTodo: (state, action) => {
            console.log('action.payload', action.payload);
            state.list = state.list.filter(td => td.id !== action.payload.id);
            console.log('state.list', state.list);
        },
        toggleTodo: (state, action) => {
            const todo = state.list.find(todo => todo.id === action.payload.id);
            if (todo) {
                todo.completed = !todo.completed;
            }
        },
    }
})


export const { addTodo , deleteTodo, toggleTodo} = todoSlice.actions;
export default todoSlice.reducer;