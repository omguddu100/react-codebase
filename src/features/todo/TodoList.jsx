import { useSelector,useDispatch  } from 'react-redux';
import { deleteTodo ,toggleTodo} from './context/todoReducer';

function TodoList() {
    const todos = useSelector((state) => state.todos.list);
    const dispatch = useDispatch();

    return (
    <>
    <h2>Todo List</h2>
  
      <ul style={{ listStyle: 'none', padding: 0, marginTop: '20px' }}>
        {todos.map((todo, index) => (
            <li style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center',
              padding: '8px', 
              borderBottom: '1px solid #eee' 
            }} key={index}>
            <span onClick={() => dispatch(toggleTodo( {id: todo.id}))} style={{ 
                textDecoration: todo.completed ? 'line-through' : 'none',
                cursor: 'pointer',
              }}>   
            {todo.name}</span>
                <button 
              onClick={() => dispatch(deleteTodo( {id: todo.id}))}
              style={{ background: '#ff4d4d', color: '#fff', border: 'none', padding: '4px 8px', cursor: 'pointer' }}
            >
              Delete
            </button>
            </li>
        ))}
        </ul>
    </>
    )
}
export default TodoList
