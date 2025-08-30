import { useState, useEffect } from 'react'
import './App.css'
import Navbar from './components/NAvbar'
import { v4 as uuidv4 } from 'uuid';

function App() {
  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState([])


  useEffect(() => {
    let todoString = localStorage.getItem("todos")
    if (todoString) {
      setTodos(JSON.parse(todoString))
    }
  }, [])

 
  useEffect(() => {
    if (todos.length>0){localStorage.setItem("todos", JSON.stringify(todos))}
    
  }, [todos])

  const handleEdit = (e, id) => {
    let t = todos.filter(i => i.id === id)
    setTodo(t[0].todo)
    let newTodos = todos.filter(item => item.id !== id)
    setTodos(newTodos)
  }

  const handleDelete = (e, id) => {
    let newTodos = todos.filter(item => item.id !== id)
    setTodos(newTodos)
  }

  const handleChange = (e) => {
    setTodo(e.target.value)
  }

  const handleAdd = () => {
    if (!todo.trim()) return
    setTodos([...todos, { id: uuidv4(), todo, isCompleted: false }])
    setTodo("")
  }

  const handleCheckbox = (e) => {
    let id = e.target.name
    let index = todos.findIndex(item => item.id === id)
    let newTodos = [...todos]
    newTodos[index].isCompleted = !newTodos[index].isCompleted
    setTodos(newTodos)
  }

  return (
    <>
      <Navbar />
      <div className="container mx-auto my-8 rounded-2xl p-6 bg-gradient-to-r from-violet-100 via-purple-100 to-pink-100 min-h-screen shadow-lg">
        
        
        <div className="text-center mb-6">
          <h1 className="text-3xl font-extrabold text-violet-800 tracking-wide">✨ My Todo List</h1>
          <p className="text-gray-600">Stay organized, stay productive 🚀</p>
        </div>

       
        <div className="flex justify-center items-center gap-3 mb-8">
          <input
            onChange={handleChange}
            value={todo}
            type="text"
            placeholder="Enter your task..."
            className="bg-white w-96 px-4 py-2 rounded-xl shadow focus:outline-none focus:ring-2 focus:ring-violet-400"
          />
          <button
            onClick={handleAdd}
            className="cursor-pointer bg-violet-600 hover:bg-violet-800 font-semibold transition-all px-5 py-2 text-white rounded-xl shadow-md"
          >
            ➕ Add
          </button>
        </div>

        {/* Todos List */}
        <h2 className="text-2xl font-bold text-violet-700 mb-4">Your Todos</h2>
        <div className="space-y-4">
          {todos.length === 0 && (
            <div className="text-gray-500 italic">No todos yet... add some! 🎉</div>
          )}
          {todos.map(item => (
            <div
              key={item.id}
              className="todo flex justify-between items-center bg-white p-4 rounded-xl shadow-md hover:shadow-xl transition-all"
            >
              {/* Left side: checkbox + text */}
              <div className="flex items-center gap-3">
                <input
                  name={item.id}
                  onChange={handleCheckbox}
                  type="checkbox"
                  checked={item.isCompleted}
                  className="h-5 w-5 text-violet-600 focus:ring-violet-500 rounded"
                />
                <span className={item.isCompleted ? "line-through text-gray-400" : "text-gray-800 font-medium"}>
                  {item.todo}
                </span>
              </div>

              {/* Buttons */}
              <div className="flex gap-3">
                <button
                  onClick={(e) => handleEdit(e, item.id)}
                  className="bg-yellow-400 hover:bg-yellow-500 text-white px-4 py-1 rounded-lg shadow font-semibold transition-all"
                >
                  ✏️ Edit
                </button>
                <button
                  onClick={(e) => handleDelete(e, item.id)}
                  className="bg-red-500 hover:bg-red-700 text-white px-4 py-1 rounded-lg shadow font-semibold transition-all"
                >
                  🗑️ Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

export default App
