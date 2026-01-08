import EditableField from "../../shared/editable-field";
import DeleteButton from "../../shared/delete-button";
import '../../../styles/posts/comment-item.css';

function CommentItem({ comment, isOwner, onUpdate, onDelete }) {
    return (
        <li className={`comment-item ${isOwner ? 'comment-item-owner' : ''}`}>
            
            <div className="comment-item-content">
                
                {/* --- אזור הכותרת (Name) --- */}
                <div className="comment-item-title" style={{ fontWeight: 'bold', marginBottom: '5px' }}>
                    {isOwner ? (
                        <EditableField 
                            value={comment.name}
                            onSave={(newVal) => onUpdate(comment.id, { name: newVal })}
                        />
                    ) : (
                        <span>{comment.name}</span>
                    )}
                </div>

                {/* --- אזור האימייל --- */}
                <div className="comment-item-meta" style={{ fontSize: '0.85em', color: '#666', marginBottom: '10px' }}>
                    {comment.email} {isOwner && <b>(You)</b>}
                </div>

                {/* --- אזור התוכן (Body) --- */}
                <div className="comment-item-body">
                    {isOwner ? (
                        <EditableField 
                            value={comment.body}
                            inputType="textarea" 
                            onSave={(newVal) => onUpdate(comment.id, { body: newVal })}
                        />
                    ) : (
                        <span>{comment.body}</span>
                    )}
                </div>

                {/* --- כפתור מחיקה --- */}
                {isOwner && (
                    <div style={{ marginTop: '10px' }}>
                        <DeleteButton handleDelete={() => onDelete(comment.id, comment.email)}/>
                    </div>
                )}
            </div>
        </li>
    );
}

export default CommentItem;