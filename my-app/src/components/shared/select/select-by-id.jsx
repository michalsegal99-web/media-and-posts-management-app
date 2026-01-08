// components/SelectById.jsx
import '../../../styles/select/select-by-id.css';

function SelectById({ onSelect }) {
    return (
        <button onClick={onSelect} className="select-by-id">
            לפי מזהה (ID)
        </button>
    );
}
export default SelectById;