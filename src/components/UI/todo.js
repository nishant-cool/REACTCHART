import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"


function TodoList(){
    const [text, setText] = useState('')
    const [todos, setTodos] =useState([])
    const navigate  =useNavigate()
    const addTodo =(e)=>{
        setTodos(prev => [...prev,{id: Date.now(),text,completed: false}])
        localStorage.setItem("todo",text)
        setText('')
        
    }
    const handletext =(e)=>{
        setText(e.target.value)
    }

    const deleteTodo =(id)=>{
        setTodos(prev =>prev.filter((todo)=> todo.id!==id))
        localStorage.removeItem("todo")
    }
    const toogleTodo =(id)=>{
        setTodos(todos.map((todo)=> todo.id===id?{...todo,completed:!todo.completed}:todo))
    }

    useEffect(()=>{
        console.log("Component Mounted")
    },[])
    const getItem = localStorage.getItem("todo")

    return(

        <div>
            <div>
            <input type="text" onChange={handletext} value={text}></input>
            <button onClick={addTodo}>AddTodo</button>
            </div>
            <div>Current Todo length {todos.length}</div>
            <ul>
            {todos.map((todo)=>(
                    <div key={todo.id}>
                    <li>
                    <span style ={{textDecoration: todo.completed?"line-through":''}} onClick={() =>toogleTodo(todo.id)}>{getItem || todo.text}</span> 
                    </li>
                    <button onClick={()=> deleteTodo(todo.id)}>Remove Task</button>
                    </div>
            ))}
            </ul>
            <div>
                <button onClick={()=> navigate('/userList')}>UserList</button>
            </div>

        </div>
    )
}
export default TodoList