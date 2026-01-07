import { useState } from "react";

function AddAlbum({ onAdd }) {
    const [title, setTitle] = useState("");
    const [isOpen, setIsOpen] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title.trim()) return;

        onAdd(title);
        setTitle("");
        setIsOpen(false);
    };

    if (!isOpen) {
        return (
            <button 
                onClick={() => setIsOpen(true)}
                style={{ padding: "10px 20px", backgroundColor: "#3b82f6", color: "white", border: "none", borderRadius: "5px", cursor: "pointer", marginBottom: "20px" }}
            >
                + Create New Album
            </button>
        );
    }

    return (
        <div style={{ marginBottom: "20px", padding: "15px", border: "1px solid #ddd", borderRadius: "8px", backgroundColor: "#f9f9f9" }}>
            <h3>New Album</h3>
            <form onSubmit={handleSubmit} style={{ display: "flex", gap: "10px" }}>
                <input 
                    type="text" 
                    placeholder="Album Title..." 
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    style={{ padding: "8px", flex: 1, borderRadius: "4px", border: "1px solid #ccc" }}
                    autoFocus
                />
                <button type="submit" style={{ padding: "8px 16px", backgroundColor: "#22c55e", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}>Create</button>
                <button type="button" onClick={() => setIsOpen(false)} style={{ padding: "8px 16px", backgroundColor: "#ef4444", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}>Cancel</button>
            </form>
        </div>
    );
}

export default AddAlbum;