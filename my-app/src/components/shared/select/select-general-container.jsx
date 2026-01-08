import { useState } from "react";
// אנחנו מייבאים רק את ID ו-Title
import SelectById from "./select-by-id";
import SelectByTitle from "./select-by-title";
import '../../../styles/select/select-general-container.css';

function SelectContainer({ setSelectCriterion }) {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => setIsOpen(!isOpen);

    // פונקציה שתסגור את התפריט אחרי שנבחרה אפשרות
    const handleSelection = (criterion) => {
        setSelectCriterion(criterion);
        setIsOpen(false); // סגירת התפריט
    };

    return (
        <div className="select-general-container">
            {/* הכפתור הראשי */}
            <button 
                onClick={toggleMenu}
                className="select-general-button"
            >
                Sort By {isOpen ? "▲" : "▼"}
            </button>

            {/* רשימת האפשרויות - מוצגת רק אם isOpen הוא true */}
            {isOpen && (
                <div className="select-general-menu">
                    {/* כאן נשארו רק שתי האפשרויות הרלוונטיות לכולם */}
                    <SelectById onSelect={() => handleSelection('id')} />
                    <SelectByTitle onSelect={() => handleSelection('title')} />
                </div>
            )}
        </div>
    );
}

export default SelectContainer;