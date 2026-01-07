import { Link } from "react-router-dom";
import EditableField from "../shared/editable-field"; // ודאי נתיב

function Album({ album, onUpdate }) {
    return (
        <Link 
            to={`${album.id}`} 
            style={{ 
                display: "block",
                padding: "20px", 
                border: "1px solid #e5e7eb", 
                borderRadius: "8px",
                textDecoration: "none", 
                color: "inherit", 
                backgroundColor: "#fff",
                boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
                position: "relative" // חשוב
            }}
        >
            <div style={{ fontWeight: "bold", color: "#3b82f6", marginBottom: "8px" }}>
                Album #{album.id}
            </div>
            
            <div style={{ fontSize: "1.1rem" }}>
                {/* שימוש בקומפוננטת העריכה */}
                <EditableField 
                    value={album.title}
                    onSave={(newTitle) => onUpdate(album.id, newTitle)}
                />
            </div>
        </Link>
    );
}

export default Album;