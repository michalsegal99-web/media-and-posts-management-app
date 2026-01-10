import EditableField from "../../shared/editable-field";
import DeleteButton from "../../shared/delete-button";
import '../../../styles/posts/comment-item.css';

function CommentItem({ comment, isOwner, onUpdate, onDelete }) {
    return (
        <li className={`comment-item ${isOwner ? 'comment-item-owner' : ''}`}>

            <div className="comment-item-email">
                {comment.email} {isOwner && <span>(You)</span>}
            </div>

            <div className="comment-item-title">
                {isOwner ? (
                    <EditableField 
                        value={comment.name}
                        onSave={(newVal) => onUpdate(comment.id, { name: newVal })}
                    />
                ) : (
                    <span>{comment.name}</span>
                )}
            </div>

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

            {isOwner && (
                <div className="comment-item-actions">
                    <DeleteButton handleDelete={() => onDelete(comment.id, comment.email)}/>
                </div>
            )}
        </li>
    );
}

export default CommentItem;