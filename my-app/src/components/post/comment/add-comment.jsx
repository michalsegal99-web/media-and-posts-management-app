import { useState } from "react";
import '../../../styles/posts/add-comment.css';

function AddComment({ onAdd }) {
    const [body, setBody] = useState("");

    const handleClick = () => {
        if (!body.trim()) return; // לא שולחים אם התיבה ריקה
        
        onAdd(body); // הפעלת הפונקציה שהגיעה מהאבא
        setBody(""); // ניקוי השדה
    };

    // טיפול בלחיצה על Enter
    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            handleClick();
        }
    };

    return (
        <div className="add-comment-container">
            <input 
                type="text" 
                placeholder="Write a comment..." 
                value={body}
                onChange={(e) => setBody(e.target.value)}
                onKeyDown={handleKeyDown}
                className="add-comment-input"
            />
            <button 
                onClick={handleClick}
                disabled={!body.trim()} // הכפתור לא פעיל אם אין טקסט
                className="add-comment-button"
            >
                Post
            </button>
        </div>
    );
}

export default AddComment;