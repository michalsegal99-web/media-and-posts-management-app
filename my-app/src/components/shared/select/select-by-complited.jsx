// components/SelectByCompleted.jsx
import '../../../styles/select/select-by-completed.css';

function SelectByCompleted({ onSelect }) {
    return (
        <button onClick={onSelect} className="select-by-completed">
            לפי ביצוע (Check)
        </button>
    );
}
export default SelectByCompleted;