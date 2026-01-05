// src/components/todo.jsx
import EditableField from "../shared/editable-field";
import DeleteButton from "../shared/delete-button";

function Todo({ todo, deleteTodo, updateTodo }) {
    
    const handleDelete = () => deleteTodo(todo.id);

    const handleToggle = () => {
        updateTodo(todo.id, { completed: !todo.completed });
    };

    // הפונקציה שתעבור לקומפוננטה הגנרית ותרוץ רק כשלוחצים Save
    const handleUpdateTitle = (newTitle) => {
        updateTodo(todo.id, { title: newTitle });
    };

    return (
        <div
            style={{
                border: "1px solid #e5e7eb",
                borderRadius: "8px",
                padding: "0.75rem",
                marginBottom: "0.5rem",
                display: "flex",
                alignItems: "center",
                gap: "1rem",
                backgroundColor: todo.completed ? "#f9fafb" : "white"
            }}
        >
            <span style={{ color: "#888", fontSize: "0.9em" }}>
                <b>ID:</b> {todo.id}
            </span>

            {/* --- כאן השינוי הגדול: שימוש בקומפוננטה הגנרית --- */}
            {/* אנחנו עוטפים את זה ב-DIV כדי לתפוס את המקום */}
            <div style={{ flex: 1 }}>
                <EditableField 
                    value={todo.title} 
                    onSave={handleUpdateTitle} 
                />
            </div>

            <input
                type="checkbox"
                checked={todo.completed}
                onChange={handleToggle} 
                style={{ cursor: "pointer", width: "18px", height: "18px" }}
            />

            <DeleteButton handleDelete={handleDelete}/>
        </div>
    );
}

export default Todo;
