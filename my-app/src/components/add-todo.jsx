// components/AddTodo.jsx
import { useState } from "react";

function AddTodo({ onAdd }) {
    const [title, setTitle] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault(); // מונע ריענון של הדף אם זה בתוך form
        if (!title) return; // הגנה: לא להוסיף אם ריק

        onAdd(title); // שליחת המידע לאבא
        setTitle(""); // ניקוי השדה לאחר ההוספה
    };

    return (
        <div className="add-todo-container" style={{ marginTop: "20px", borderTop: "1px solid #eee", paddingTop: "10px" }}>
            <form onSubmit={handleSubmit} style={{ display: "flex", gap: "10px" }}>
                <input 
                    type="text" 
                    placeholder="Add new Todo..." 
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    style={{ padding: "5px", flex: 1 }}
                />
                <button type="submit" style={{ cursor: "pointer" }}>Add</button>
            </form>
        </div>
    );
}

export default AddTodo;