function DeleteButton({ handleDelete }) {
  return (
    <button
      onClick={handleDelete}
      style={{
        backgroundColor: "#ef4444",
        color: "white",
        border: "none",
        padding: "6px 10px",
        borderRadius: "4px",
        cursor: "pointer",
        fontSize: "16px"
      }}
      title="Delete"
    >
      🗑️
    </button>
  );
}

export default DeleteButton;
