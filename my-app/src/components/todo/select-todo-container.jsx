import { useState } from "react";
import SelectById from "../shared/select/select-by-id";
import SelectByTitle from "../shared/select/select-by-title";
import SelectByCompleted from "../shared/select/select-by-complited";
import '../../styles/todos/select-todo-container.css';

function SelectTodoContainer({selectCriterion, setSelectCriterion }) {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => setIsOpen(!isOpen);

    const handleSelection = (criterion) => {
        setSelectCriterion(criterion);
        setIsOpen(false);
    };

    return (
        <div className="select-todo-container">
            <button onClick={toggleMenu} className="select-todo-button">
              sort by {selectCriterion || "id"}
            </button>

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