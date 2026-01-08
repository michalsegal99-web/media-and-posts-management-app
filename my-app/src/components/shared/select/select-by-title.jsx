// components/SelectByTitle.jsx
import '../../../styles/select/select-by-title.css';

function SelectByTitle({ onSelect }) {
    return (
        <button onClick={onSelect} className="select-by-title">
            לפי כותרת (Title)
        </button>
    );
}
export default SelectByTitle;