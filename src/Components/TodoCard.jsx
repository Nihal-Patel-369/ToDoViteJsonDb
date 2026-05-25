import { FaTrash, FaCheck } from 'react-icons/fa'

function TodoCard({ todo, onDelete, onToggle }) {
    return (
        <div className="todo-card d-flex justify-content-between align-items-center">
            <div>
                <h6 className={todo.completed ? 'completed-task' : ''}>
                    {todo.title}
                </h6>
                <p className="ai-text">
                    {todo.suggestion}
                </p>
            </div>

            <div className="d-flex gap-2">
                <button
                    className="btn btn-success btn-sm"
                    onClick={() => onToggle(todo)}
                >
                    <FaCheck />
                </button>

                <button
                    className="btn btn-danger btn-sm"
                    onClick={() => onDelete(todo.id)}
                >
                    <FaTrash />
                </button>
            </div>
        </div>
    )
}

export default TodoCard