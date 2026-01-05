// src/components/EditableField.jsx
import { useState } from "react";

function EditableField({ value, onSave, inputType = "input" }) {
    const [isEditing, setIsEditing] = useState(false);
    const [tempValue, setTempValue] = useState(value);

    // התחלת עריכה
    const handleEditClick = () => {
        setIsEditing(true);
        setTempValue(value); // מאתחלים לערך הנוכחי
    };

    // ביטול עריכה
    const handleCancel = () => {
        setIsEditing(false);
        setTempValue(value); // חוזרים לערך המקורי
    };

    // שמירה
    const handleSaveClick = () => {
        if (tempValue.trim() !== "") {
            onSave(tempValue); // שולחים לאבא את המידע החדש
        }
        setIsEditing(false);
    };

    // תצוגה במצב "צפייה" (לא עריכה)
    if (!isEditing) {
        return (
            <div style={{ display: "flex", gap: "10px", alignItems: "center", flex: 1 }}>
                <span style={{ flex: 1 }}>{value}</span>
                <button 
                    onClick={handleEditClick}
                    style={{ backgroundColor: "#3b82f6", color: "white", border: "none", padding: "5px 10px", borderRadius: "4px", cursor: "pointer" }}
                >
                    Edit
                </button>
            </div>
        );
    }

    // תצוגה במצב "עריכה"
    return (
        <div style={{ display: "flex", gap: "5px", alignItems: "center", flex: 1 }}>
            {/* בדיקה האם להציג שורה אחת או תיבת טקסט גדולה */}
            {inputType === "textarea" ? (
                <textarea 
                    value={tempValue}
                    onChange={(e) => setTempValue(e.target.value)}
                    style={{ flex: 1, padding: "5px" }}
                />
            ) : (
                <input 
                    type="text" 
                    value={tempValue}
                    onChange={(e) => setTempValue(e.target.value)}
                    style={{ flex: 1, padding: "5px" }}
                />
            )}

            <button onClick={handleSaveClick} style={{ backgroundColor: "#22c55e", color: "white", border: "none", padding: "5px", borderRadius: "4px", cursor: "pointer" }}>
                Save
            </button>
            <button onClick={handleCancel} style={{ backgroundColor: "#9ca3af", color: "white", border: "none", padding: "5px", borderRadius: "4px", cursor: "pointer" }}>
                Cancel
            </button>
        </div>
    );
}

export default EditableField;