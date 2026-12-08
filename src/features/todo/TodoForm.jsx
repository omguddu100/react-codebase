import { useState} from 'react'
import { useDispatch } from 'react-redux';
import { addTodo } from './context/todoReducer';

function TodoForm() {
   const [text, setText] = useState('');
   const dispatch = useDispatch();

   const handleSubmit = (e) => {
    e.preventDefault()
    dispatch(addTodo({ name: text }))
    setText('')
  }
  return (
    <>
      <h2>Add Todo</h2>
      <form onSubmit={handleSubmit} >
        <input type="text" value={text}  onChange={(e) => setText(e.target.value)} placeholder="Enter todo" />
        <button type="submit" >Add</button>
      </form>
    </>
  )
}
export default TodoForm