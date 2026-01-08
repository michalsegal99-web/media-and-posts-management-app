import { useState } from "react";
import '../../../styles/posts/add-comment.css';

function AddComment({ onAdd }) {
    const [title, setTitle] = useState(""); 
    const [body, setBody] = useState("");

    const handleClick = () => {
        if (!title.trim() || !body.trim()) return;
        
        onAdd(title, body);

        setTitle("");
        setBody("");
    };

    return (
        <div className="add-comment-container">
            <h4>Add a Comment</h4>
            
            {/* שדה לכותרת התגובה (name) */}
            <input 
                type="text" 
                placeholder="Subject / Title" 
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="add-comment-input title-input"
                style={{ marginBottom: '8px', fontWeight: 'bold' }}
            />

            {/* שדה לתוכן התגובה (body) */}
            <textarea 
                placeholder="Write your comment here..." 
                value={body}
                onChange={(e) => setBody(e.target.value)}
                className="add-comment-input body-input"
                rows="3"
            />

            <button 
                onClick={handleClick}
                disabled={!title.trim() || !body.trim()} 
                className="add-comment-button"
            >
                Post
            </button>
        </div>
    );
}

export default AddComment;