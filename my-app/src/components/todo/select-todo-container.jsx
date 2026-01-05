import { useState } from "react";
import SelectById from "../shared/select/select-by-id";
import SelectByTitle from "../shared/select/select-by-title";
import SelectByCompleted from "../shared/select/select-by-complited";

function SelectTodoContainer({ setSelectCriterion }) {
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
            <button onClick={toggleMenu}>
                מיין לפי {isOpen ? "▲" : "▼"}
            </button>

            {/* רשימת האפשרויות - מוצגת רק אם isOpen הוא true */}
            {isOpen && (
                <div style={{
                    position: "absolute",
                    top: "100%",
                    left: 0,
                    border: "1px solid black",
                    backgroundColor: "white",
                    zIndex: 10,
                    display: "flex",
                    flexDirection: "column"
                }}>
                    <SelectById onSelect={() => handleSelection('id')} />
                    <SelectByTitle onSelect={() => handleSelection('title')} />
                    <SelectByCompleted onSelect={() => handleSelection('completed')} />
                </div>
            )}
        </div>
    );
}

export default SelectTodoContainer;