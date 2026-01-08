import { useState } from "react";
import SelectById from "../shared/select/select-by-id";
import SelectByTitle from "../shared/select/select-by-title";
import SelectByCompleted from "../shared/select/select-by-complited";
import '../../styles/todos/select-todo-container.css';

function SelectTodoContainer({ setSelectCriterion }) {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => setIsOpen(!isOpen);

    // פונקציה שתסגור את התפריט אחרי שנבחרה אפשרות
    const handleSelection = (criterion) => {
        setSelectCriterion(criterion);
        setIsOpen(false); // סגירת התפריט
    };

    return (
        <div className="select-todo-container">
            {/* הכפתור הראשי */}
            <button onClick={toggleMenu} className="select-todo-button">
                מיין לפי {isOpen ? "▲" : "▼"}
            </button>

            {/* רשימת האפשרויות - מוצגת רק אם isOpen הוא true */}
            {isOpen && (
                <div className="select-todo-menu">
                    <SelectById onSelect={() => handleSelection('id')} />
                    <SelectByTitle onSelect={() => handleSelection('title')} />
                    <SelectByCompleted onSelect={() => handleSelection('completed')} />
                </div>
            )}
        </div>
    );
}

export default SelectTodoContainer;