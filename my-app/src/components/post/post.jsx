import { useState } from "react";
import EditableField from "../shared/editable-field";
import CommentsSection from "./comment/comment-section";
import DeleteButton from "../shared/delete-button";

function Post({ post, deletePost, updatePost, activeUserId }) {
    const [isExpanded, setIsExpanded] = useState(false);
    const [showComments, setShowComments] = useState(false);

    // בדיקת בעלות: האם ה-ID של יוצר הפוסט שווה ל-ID של המשתמש המחובר
    const isOwner = post.userId === Number(activeUserId);

    return (
        <div style={{ 
            border: isExpanded ? "2px solid #3b82f6" : "1px solid #ccc",
            margin: "10px 0", padding: "10px", borderRadius: "8px",
            backgroundColor: isOwner ? "#f0f9ff" : "white" // הדגשה קלה לפוסטים שלי
        }}>
            
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{color: "#888", fontSize: "0.8rem"}}>Post #{post.id} (User {post.userId})</span>
                
                {/* לוגיקה לכותרת: אם אני הבעלים - אפשר לערוך. אם לא - רק טקסט */}
                <div style={{ flex: 1, margin: "0 10px", fontWeight: "bold" }}>
                    {isOwner ? (
                        <EditableField 
                            value={post.title} 
                            onSave={(newVal) => updatePost(post.id, { title: newVal })} 
                        />
                    ) : (
                        <span>{post.title}</span>
                    )}
                </div>

                <button onClick={() => setIsExpanded(!isExpanded)}>
                    {isExpanded ? "Close" : "Read More"}
                </button>
                 
                {/* כפתור מחיקה - מוצג רק לבעלים */}
                {isOwner && (
                    <DeleteButton handleDelete={() => deletePost(post.id)}/>
                )}
            </div>

            {isExpanded && (
                <div style={{ marginTop: "15px", padding: "10px", background: "#fafafa" }}>
                    
                    {/* גוף הפוסט - עריכה רק לבעלים */}
                    <div style={{ marginBottom: "15px" }}>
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
                        style={{ marginTop: "10px", color: "blue", background: "none", border: "none", cursor: "pointer" }}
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
