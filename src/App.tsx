import './App.css'
import {useState, useRef} from 'react'
import TodoItem from './TodoItem'

function App() {
  const [todoList, setTodoList] = useState<string[]>([])
  const inputRef = useRef<HTMLInputElement>(null)

  const targetDate = new Date('2026-12-25')
  const today = new Date()

  const diffTime = targetDate.getTime() - today.getTime()
  const dday = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

  function addTodo(){
    if (inputRef.current) {
      setTodoList([...todoList, inputRef.current.value])
      inputRef.current.value =""
    }
  }

  function removeTodo(idx: number){
    const newTodoList = [...todoList]
    newTodoList.splice(idx, 1)
    setTodoList(newTodoList)
  }

  return (
    <div className = "container">
      <h1>Todo List</h1>

      <div className ="dday">
        D-{dday}
      </div>
      <ul>
        {todoList.map((todo, idx) => (
          <TodoItem
            key={idx}
            todo={todo}
            idx={idx}
            onRemove={removeTodo}
            />
        ))}
      </ul>
      <input ref={inputRef} /> 
      <button onClick={addTodo}>Add</button>
    </div>
  )
}

export default App
