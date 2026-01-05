// components/SelectById.jsx
function SelectById({ onSelect }) {
    return (
        <button onClick={onSelect} style={{ padding: "5px 10px", cursor: "pointer" }}>
            לפי מזהה (ID)
        </button>
    );
}
export default SelectById;