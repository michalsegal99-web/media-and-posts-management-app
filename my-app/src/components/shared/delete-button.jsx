import '../../styles/delete-button.css';

function DeleteButton({ handleDelete }) {
  return (
    <button
      onClick={handleDelete}
      className="delete-button"
      title="Delete"
    >
      🗑️
    </button>
  );
}

export default DeleteButton;
