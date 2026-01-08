import { useState } from "react";
import EditableField from "../shared/editable-field";
import CommentsSection from "./comment/comment-section";
import DeleteButton from "../shared/delete-button";
import '../../styles/posts/post.css';

function Post({ post, deletePost, updatePost, activeUserId }) {
    const [isExpanded, setIsExpanded] = useState(false);
    const [showComments, setShowComments] = useState(false);

    // בדיקת בעלות: האם ה-ID של יוצר הפוסט שווה ל-ID של המשתמש המחובר
    const isOwner = post.userId === Number(activeUserId);

    return (
        <div className={`post ${isExpanded ? 'post-expanded' : ''} ${isOwner ? 'post-owner' : ''}`}>
            
            <div className="post-header">
                <span className="post-meta">Post #{post.id} (User {post.userId})</span>
                
                {/* לוגיקה לכותרת: אם אני הבעלים - אפשר לערוך. אם לא - רק טקסט */}
                <div className="post-title">
                    {isOwner ? (
                        <EditableField 
                            value={post.title} 
                            onSave={(newVal) => updatePost(post.id, { title: newVal })} 
                        />
                    ) : (
                        <span>{post.title}</span>
                    )}
                </div>

                <button onClick={() => setIsExpanded(!isExpanded)} className="post-expand-btn">
                    {isExpanded ? "Close" : "Read More"}
                </button>
                 
                {/* כפתור מחיקה - מוצג רק לבעלים */}
                {isOwner && (
                    <DeleteButton handleDelete={() => deletePost(post.id)}/>
                )}
            </div>

            {isExpanded && (
                <div className="post-content">
                    
                    {/* גוף הפוסט - עריכה רק לבעלים */}
                    <div className="post-body">
                        {isOwner ? (
                            <EditableField 
                                value={post.body} 
                                inputType="textarea"
                                onSave={(newVal) => updatePost(post.id, { body: newVal })} 
                            />
                        ) : (
                            <p>{post.body}</p>
                        )}
                    </div>

                    <hr />

                    {/* כפתור תגובות - זמין לכולם */}
                    <button 
                        onClick={() => setShowComments(!showComments)}
                        className="post-comments-toggle"
                    >
                        {showComments ? "Hide Comments" : "Show Comments"}
                    </button>

                    {showComments && (
                        <CommentsSection postId={post.id} userId={activeUserId} />
                    )}
                </div>
            )}
        </div>
    );
}

export default Post;
