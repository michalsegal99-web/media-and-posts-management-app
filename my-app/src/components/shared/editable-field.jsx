import { useState } from "react";
import '../../styles/editable-field.css';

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
            <div className="editable-field-container">
                {/* שדה הקלט */}
                <input 
                    type="text" 
                    value={tempValue} 
                    onChange={(e) => setTempValue(e.target.value)}
                    onClick={handleClickInput} // חשוב למניעת גרירת הלינק
                    className="editable-field-input"
                    autoFocus
                />
                
                {/* כפתורים בשורה נפרדת */}
                <div className="editable-field-buttons">
                    <button 
                        onClick={handleSave}
                        className="editable-field-save"
                    >
                        ✓ Save
                    </button>
                    <button 
                        onClick={handleCancel}
                        className="editable-field-cancel"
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
            className="editable-field-display"
        >
            {value}
        </div>
    );
}

export default EditableField;