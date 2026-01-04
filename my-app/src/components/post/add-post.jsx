import { useState } from "react";

function AddPost({ onAdd }) {
    // State לשדות הטופס
    const [title, setTitle] = useState("");
    const [body, setBody] = useState("");
    
    // State לתצוגה: האם הטופס פתוח או סגור
    const [isFormOpen, setIsFormOpen] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault(); // מניעת ריענון הדף
        
        // ולידציה: לא שולחים אם אחד השדות ריק
        if (!title.trim() || !body.trim()) {
            alert("Please fill in both title and body.");
            return;
        }

        // שליחה לאבא (שיפעיל את ה-API)
        onAdd(title, body);

        // איפוס הטופס וסגירה
        setTitle("");
        setBody("");
        setIsFormOpen(false);
    };

    const handleCancel = () => {
        setTitle("");
        setBody("");
        setIsFormOpen(false);
    };

    // מצב סגור: מציגים רק כפתור פתיחה
    if (!isFormOpen) {
        return (
            <button 
                onClick={() => setIsFormOpen(true)}
                style={{
                    padding: "10px 20px",
                    backgroundColor: "#3b82f6",
                    color: "white",
                    border: "none",
                    borderRadius: "5px",
                    cursor: "pointer",
                    marginBottom: "20px"
                }}
            >
                + Add New Post
            </button>
        );
    }

    // מצב פתוח: מציגים את הטופס
    return (
        <div style={{ 
            border: "1px solid #e5e7eb", 
            padding: "15px", 
            borderRadius: "8px", 
            backgroundColor: "#f9fafb",
            marginBottom: "20px"
        }}>
            <h3 style={{ margin: "0 0 10px 0" }}>Create New Post</h3>
            
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {/* שדה כותרת */}
                <input 
                    type="text" 
                    placeholder="Post Title..." 
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    style={{ padding: "8px", border: "1px solid #ccc", borderRadius: "4px" }}
                    autoFocus
                />

                {/* שדה תוכן (גדול יותר) */}
                <textarea 
                    placeholder="What's on your mind?" 
                    value={body}
                    onChange={(e) => setBody(e.target.value)}
                    rows={4}
                    style={{ padding: "8px", border: "1px solid #ccc", borderRadius: "4px", resize: "vertical" }}
                />

                {/* כפתורי פעולה */}
                <div style={{ display: "flex", gap: "10px", marginTop: "5px" }}>
                    <button 
                        type="submit"
                        style={{
                            padding: "8px 16px",
                            backgroundColor: "#22c55e",
                            color: "white",
                            border: "none",
                            borderRadius: "4px",
                            cursor: "pointer"
                        }}
                    >
                        Publish
                    </button>

                    <button 
                        type="button" 
                        onClick={handleCancel}
                        style={{
                            padding: "8px 16px",
                            backgroundColor: "#ef4444",
                            color: "white",
                            border: "none",
                            borderRadius: "4px",
                            cursor: "pointer"
                        }}
                    >
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    );
}

export default AddPost;