// components/AddTodo.jsx
import { useState } from "react";
import '../../styles/todos/add-todo.css';

function AddTodo({ onAdd }) {
    const [title, setTitle] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault(); // מונע ריענון של הדף אם זה בתוך form
        if (!title) return; // הגנה: לא להוסיף אם ריק

        onAdd(title); // שליחת המידע לאבא
        setTitle(""); // ניקוי השדה לאחר ההוספה
    };

    return (
        <div className="add-todo-container">
            <form onSubmit={handleSubmit} className="add-todo-form">
                <input
                    type="text"
                    placeholder="Add new Todo..."
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="add-todo-input"
                />
                <button type="submit" className="add-todo-button">Add</button>
            </form>
        </div>
    );
}

export default AddTodo;