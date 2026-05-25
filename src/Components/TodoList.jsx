import TodoCard from './TodoCard'

function TodoList({ todos, onDelete, onToggle }) {
  if (todos.length === 0) {
    return (
      <div className="empty-box text-center mt-4">
        <p>No tasks available 🚀</p>
      </div>
    )
  }

  return (
    <div className="mt-4">
      {todos.map((todo) => (
        <TodoCard
          key={todo.id}
          todo={todo}
          onDelete={onDelete}
          onToggle={onToggle}
        />
      ))}
    </div>
  )
}

export default TodoList