import { useState } from "react";
import '../../styles/editable-field.css';

function EditableField({ value, onSave }) {
    const [isEditing, setIsEditing] = useState(false);
    const [tempValue, setTempValue] = useState(value);

    const handleSave = (e) => {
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
        e.preventDefault();
        e.stopPropagation();
    };

    if (isEditing) {
        return (
            <div className="editable-field-container">

                <input 
                    type="text" 
                    value={tempValue} 
                    onChange={(e) => setTempValue(e.target.value)}
                    onClick={handleClickInput} 
                    className="editable-field-input"
                    autoFocus
                />
                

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