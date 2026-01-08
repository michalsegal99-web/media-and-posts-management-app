import { useState } from "react";
import SelectById from "./select-by-id";
import SelectByTitle from "./select-by-title";
import '../../../styles/select/select-general-container.css';

function SelectContainer({selectCriterion, setSelectCriterion }) {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => setIsOpen(!isOpen);

    const handleSelection = (criterion) => {
        setSelectCriterion(criterion);
        setIsOpen(false);
    };

    return (
        <div className="select-general-container">
            <button 
                onClick={toggleMenu}
                className="select-general-button"
            >
                Sort By {selectCriterion || "id"}
            </button>

            {isOpen && (
                <div className="select-general-menu">
                    <SelectById onSelect={() => handleSelection('id')} />
                    <SelectByTitle onSelect={() => handleSelection('title')} />
                </div>
            )}
        </div>
    );
}

export default SelectContainer;