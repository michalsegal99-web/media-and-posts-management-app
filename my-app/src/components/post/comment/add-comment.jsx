import { useState } from "react";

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
        <div style={{ display: "flex", gap: "10px", marginTop: "15px" }}>
            <input 
                type="text" 
                placeholder="Write a comment..." 
                value={body}
                onChange={(e) => setBody(e.target.value)}
                onKeyDown={handleKeyDown}
                style={{ 
                    flex: 1, 
                    padding: "8px", 
                    borderRadius: "4px", 
                    border: "1px solid #ced4da",
                    fontSize: "0.9rem"
                }}
            />
            <button 
                onClick={handleClick}
                disabled={!body.trim()} // הכפתור לא פעיל אם אין טקסט
                style={{ 
                    padding: "8px 15px", 
                    backgroundColor: "#0d6efd", 
                    color: "white", 
                    border: "none", 
                    borderRadius: "4px", 
                    cursor: "pointer",
                    opacity: !body.trim() ? 0.6 : 1, // עמעום הכפתור אם לא פעיל
                    transition: "0.2s"
                }}
            >
                Post
            </button>
        </div>
    );
}

export default AddComment;