import { useState } from "react";

function EditableField({ value, onSave }) {
    const [isEditing, setIsEditing] = useState(false);
    const [tempValue, setTempValue] = useState(value);

    const handleSave = (e) => {
        // מונע מהקליק לעבור לאלמנטים מתחת (חשוב מאוד בתוך כרטיסיות!)
        e.preventDefault(); 
        e.stopPropagation(); 
        
        onSave(tempValue);
        setIsEditing(false);
    };

    const handleCancel = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setTempValue(value);
        setIsEditing(false);
    };

    const startEditing = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsEditing(true);
    };

    const handleClickInput = (e) => {
        // מאפשר הקלדה בלי שהדף יקפוץ
        e.preventDefault();
        e.stopPropagation();
    };

    if (isEditing) {
        return (
            <div style={{ display: "flex", flexDirection: "column", gap: "5px", width: "100%" }}>
                {/* שדה הקלט */}
                <input 
                    type="text" 
                    value={tempValue} 
                    onChange={(e) => setTempValue(e.target.value)}
                    onClick={handleClickInput} // חשוב למניעת גרירת הלינק
                    style={{ 
                        width: "100%", 
                        padding: "5px", 
                        boxSizing: "border-box", // שומר שהמסגרת לא תגדיל את הרוחב
                        borderRadius: "4px",
                        border: "1px solid #3b82f6"
                    }}
                    autoFocus
                />
                
                {/* כפתורים בשורה נפרדת */}
                <div style={{ display: "flex", gap: "5px", justifyContent: "flex-end" }}>
                    <button 
                        onClick={handleSave}
                        style={{ 
                            background: "#22c55e", color: "white", border: "none", 
                            padding: "4px 8px", borderRadius: "4px", cursor: "pointer", fontSize: "0.8rem"
                        }}
                    >
                        ✓ Save
                    </button>
                    <button 
                        onClick={handleCancel}
                        style={{ 
                            background: "#ef4444", color: "white", border: "none", 
                            padding: "4px 8px", borderRadius: "4px", cursor: "pointer", fontSize: "0.8rem"
                        }}
                    >
                        ✕ Cancel
                    </button>
                </div>
            </div>
        );
    }

    // מצב תצוגה רגיל
    return (
        <div 
            onClick={startEditing} 
            title="Click to edit"
            style={{ 
                cursor: "pointer", 
                borderBottom: "1px dashed #ccc", // רמז ויזואלי שאפשר לערוך
                display: "inline-block",
                minWidth: "20px"
            }}
        >
            {value}
        </div>
    );
}

export default EditableField;