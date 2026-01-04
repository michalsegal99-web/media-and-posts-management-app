// components/SelectByCompleted.jsx
function SelectByCompleted({ onSelect }) {
    return (
        <button onClick={onSelect} style={{ padding: "5px 10px", cursor: "pointer" }}>
            לפי ביצוע (Check)
        </button>
    );
}
export default SelectByCompleted;