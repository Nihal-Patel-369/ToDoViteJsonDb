import { useState } from 'react'
import { FaPlus } from 'react-icons/fa'

function AddTodo({ onAdd }) {
  const [task, setTask] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!task.trim()) return

    onAdd(task)
    setTask('')
  }

  return (
    <form onSubmit={handleSubmit} className="todo-form">
      <div className="input-group">
        <input
          type="text"
          className="form-control custom-input"
          placeholder="Write your next task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <button className="btn add-btn">
          <FaPlus />
        </button>
      </div>
    </form>
  )
}

export default AddTodo