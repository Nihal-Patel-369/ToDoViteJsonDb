import { useEffect, useState } from 'react'
import API from './services/api'
import AddTodo from './components/AddTodo'
import TodoList from './components/TodoList'
import { getTaskSuggestion } from './services/gemini'

function App() {
  const [todos, setTodos] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchTodos = async () => {
    try {
      const response = await API.get('/todos')
      setTodos(response.data)
    } catch (error) {
      console.log('Error fetching todos', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchTodos()
  }, [])

  const addTodo = async (title) => {
  try {
    const aiSuggestion = await getTaskSuggestion(title)

    const response = await API.post('/todos', {
      title,
      completed: false,
      suggestion: aiSuggestion
    })

    setTodos((prev) => [...prev, response.data])
  } catch (error) {
    console.log(error)
  }
}

  const deleteTodo = async (id) => {
    try {
      await API.delete(`/todos/${id}`)
      setTodos((prev) => prev.filter((todo) => todo.id !== id))
    } catch (error) {
      console.log(error)
    }
  }

  const toggleTodo = async (todo) => {
    try {
      const updatedTodo = {
        ...todo,
        completed: !todo.completed
      }

      await API.put(`/todos/${todo.id}`, updatedTodo)

      setTodos((prev) =>
        prev.map((item) =>
          item.id === todo.id ? updatedTodo : item
        )
      )
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <div className="app-wrapper">
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-lg-7">
            <div className="main-card">
              <div className="text-center mb-4">
                <h1 className="main-title">Modern ToDo</h1>
                <p className="subtitle">
                  Organize your daily workflow beautifully.
                </p>
                <p className='subtitle'>Add gemini API key in .env and see AI suggestion (get for free from <a href="https://aistudio.google.com/">Google AI Studio</a>)</p>
              </div>

              <AddTodo onAdd={addTodo} />

              {loading ? (
                <div className="text-center mt-4">
                  <div className="spinner-border text-light"></div>
                </div>
              ) : (
                <TodoList
                  todos={todos}
                  onDelete={deleteTodo}
                  onToggle={toggleTodo}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App