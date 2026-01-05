// components/SelectByTitle.jsx
function SelectByTitle({ onSelect }) {
    return (
        <button onClick={onSelect} style={{ padding: "5px 10px", cursor: "pointer" }}>
            לפי כותרת (Title)
        </button>
    );
}
export default SelectByTitle;