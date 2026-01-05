import EditableField from "../../shared/editable-field";
import DeleteButton from "../../shared/delete-button";

function CommentItem({ comment, isOwner, onUpdate, onDelete }) {
    return (
        <li style={{ 
            marginBottom: "10px", 
            padding: "10px", 
            backgroundColor: isOwner ? "#eef2ff" : "#f9fafb", // צבע שונה אם זה שלי
            border: "1px solid #eee",
            borderRadius: "6px"
        }}>
            {/* כותרת קטנה עם האימייל */}
            <div style={{ fontSize: "0.75rem", color: "#6b7280", marginBottom: "4px" }}>
                {comment.email} {isOwner && <b>(You)</b>}
            </div>

            <div style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                {/* אזור התוכן - גנרי */}
                <div style={{ flex: 1, fontSize: "0.9rem" }}>
                    {isOwner ? (
                        <EditableField 
                            value={comment.body}
                            onSave={(newVal) => onUpdate(comment.id, newVal)}
                        />
                    ) : (
                        <span>{comment.body}</span>
                    )}
                </div>

                {/* כפתור מחיקה - רק לבעלים */}
                {isOwner && (
                    <DeleteButton handleDelete={() => onDelete(comment.id, comment.email)}/>
                )}
            </div>
        </li>
    );
}

export default CommentItem;
