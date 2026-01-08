import EditableField from "../../shared/editable-field";
import DeleteButton from "../../shared/delete-button";
import '../../../styles/posts/comment-item.css';

function CommentItem({ comment, isOwner, onUpdate, onDelete }) {
    return (
        <li className={`comment-item ${isOwner ? 'comment-item-owner' : ''}`}>
            {/* כותרת קטנה עם האימייל */}
            <div className="comment-item-header">
                {comment.email} {isOwner && <b>(You)</b>}
            </div>

            <div className="comment-item-content">
                {/* אזור התוכן - גנרי */}
                <div className="comment-item-body">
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
