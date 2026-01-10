import { useState } from "react";
import { useUser } from "../../context/user-context";

import EditableField from "../shared/editable-field";
import CommentsSection from "./comment/comment-section";
import DeleteButton from "../shared/delete-button";
import '../../styles/posts/post.css';

function Post({ post, deletePost, updatePost }) {
    const { user } = useUser(); 

    const [isExpanded, setIsExpanded] = useState(false);
    const [showComments, setShowComments] = useState(false);
    const isOwner = user && String(post.userId) === String(user.id);

    return (
        <div className={`post ${isExpanded ? 'post-expanded' : ''} ${isOwner ? 'post-owner' : ''}`}>
            
            <div className="post-header">
                <span className="post-meta">Post #{post.id} (User {post.userId})</span>
                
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
                
                {/* כפתור מחיקה - מוצג רק לבעלים */}
                {isOwner && (
                    <DeleteButton handleDelete={() => deletePost(post.id)}/>
                )}
                
                <button onClick={() => setIsExpanded(!isExpanded)} className="post-expand-btn">
                    {isExpanded ? "Close" : "Read More"}
                </button>
            </div>

            {isExpanded && (
                <div className="post-content">
                    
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

                    <button 
                        onClick={() => setShowComments(!showComments)}
                        className="post-comments-toggle"
                    >
                        {showComments ? "Hide Comments" : "Show Comments"}
                    </button>

                    {showComments && (
                        <CommentsSection postId={post.id} />
                    )}
                </div>
            )}
        </div>
    );
}

export default Post;