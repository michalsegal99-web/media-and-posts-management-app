import EditableField from "../shared/editable-field";
import DeleteButton from "../shared/delete-button";
import '../../styles/todos/todo.css';

function Todo({ todo, deleteTodo, updateTodo }) {
    
    const handleDelete = () => deleteTodo(todo.id);

    const handleToggle = () => {
        updateTodo(todo.id, { completed: !todo.completed });
    };

    const handleUpdateTitle = (newTitle) => {
        updateTodo(todo.id, { title: newTitle });
    };

    return (
        <div className={`todo-item ${todo.completed ? 'todo-item-completed' : ''}`}>
            <span className="todo-item-id">
                <b>ID:</b> {todo.id}
            </span>

            <div className="todo-item-title">
                <EditableField 
                    value={todo.title} 
                    onSave={handleUpdateTitle} 
                />
            </div>

            <input
                type="checkbox"
                checked={todo.completed}
                onChange={handleToggle} 
                className="todo-item-checkbox"
            />

            <DeleteButton handleDelete={handleDelete}/>
        </div>
    );
}

export default Todo;
