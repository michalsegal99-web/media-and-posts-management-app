import { useState } from "react";
// אנחנו מייבאים רק את ID ו-Title
import SelectById from "./select-by-id";
import SelectByTitle from "./select-by-title";

function SelectContainer({ setSelectCriterion }) {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => setIsOpen(!isOpen);

    // פונקציה שתסגור את התפריט אחרי שנבחרה אפשרות
    const handleSelection = (criterion) => {
        setSelectCriterion(criterion);
        setIsOpen(false); // סגירת התפריט
    };

    return (
        <div style={{ position: "relative", display: "inline-block" }}>
            {/* הכפתור הראשי */}
            <button 
                onClick={toggleMenu}
                style={{ 
                    padding: "5px 10px", 
                    cursor: "pointer",
                    backgroundColor: "#f3f4f6",
                    border: "1px solid #ccc",
                    borderRadius: "4px"
                }}
            >
                Sort By {isOpen ? "▲" : "▼"}
            </button>

            {/* רשימת האפשרויות - מוצגת רק אם isOpen הוא true */}
            {isOpen && (
                <div style={{
                    position: "absolute",
                    top: "100%",
                    left: 0,
                    border: "1px solid #ccc",
                    backgroundColor: "white",
                    zIndex: 10,
                    display: "flex",
                    flexDirection: "column",
                    minWidth: "120px",
                    boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
                }}>
                    {/* כאן נשארו רק שתי האפשרויות הרלוונטיות לכולם */}
                    <SelectById onSelect={() => handleSelection('id')} />
                    <SelectByTitle onSelect={() => handleSelection('title')} />
                </div>
            )}
        </div>
    );
}

export default SelectContainer;