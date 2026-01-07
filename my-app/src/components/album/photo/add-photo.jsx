import { useState } from "react";

function AddPhoto({ onAdd }) {
    const [title, setTitle] = useState("");
    const [url, setUrl] = useState("");
    const [isOpen, setIsOpen] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title.trim() || !url.trim()) return;

        // בד"כ בשרת דמו משתמשים באותו URL גם לתמונה מלאה וגם ל-thumbnail
        onAdd({ title, url, thumbnailUrl: url });
        
        // איפוס
        setTitle("");
        setUrl("");
        setIsOpen(false);
    };

    if (!isOpen) {
        return (
            <button 
                onClick={() => setIsOpen(true)}
                style={{ 
                    padding: "10px 20px", backgroundColor: "#3b82f6", color: "white", 
                    border: "none", borderRadius: "5px", cursor: "pointer", 
                    marginBottom: "20px", display: "block", width: "100%" 
                }}
            >
                + Add New Photo
            </button>
        );
    }

    return (
        <div style={{ marginBottom: "20px", padding: "15px", border: "1px solid #ddd", borderRadius: "8px", backgroundColor: "#f0f9ff" }}>
            <h4 style={{ marginTop: 0 }}>Add Photo</h4>
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                <input 
                    type="text" 
                    placeholder="Photo Title..." 
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    style={{ padding: "8px", borderRadius: "4px", border: "1px solid #ccc" }}
                    autoFocus
                />
                <input 
                    type="url" 
                    placeholder="Image URL (http://...)" 
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    style={{ padding: "8px", borderRadius: "4px", border: "1px solid #ccc" }}
                />
                <div style={{ display: "flex", gap: "10px" }}>
                    <button type="submit" style={{ padding: "8px 16px", backgroundColor: "#22c55e", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}>Add</button>
                    <button type="button" onClick={() => setIsOpen(false)} style={{ padding: "8px 16px", backgroundColor: "#ef4444", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}>Cancel</button>
                </div>
            </form>
        </div>
    );
}

export default AddPhoto;