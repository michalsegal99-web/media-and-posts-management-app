import { useState, useEffect } from "react";
import { getCommentsByPost, addComment, deleteComment, updateComment } from "../../../api/posts";
import { useUser } from "../../../context/user-context";

import CommentItem from "./comment-item";
import AddComment from "./add-comment";
import '../../../styles/posts/comment-section.css';

function CommentsSection({ postId }) {
    const { user } = useUser();

    const [comments, setComments] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        async function loadData() {
            setLoading(true);
            try {
                const data = await getCommentsByPost(postId);
                setComments(data);
            } catch (err) {
                console.error("Error loading comments:", err);
            } finally {
                setLoading(false);
            }
        }
        loadData();
    }, [postId]);

    const handleAdd = async (name, body) => {
        if (!user) {
            alert("Must be logged in to comment");
            return;
        }

        const newComment = {
            postId,
            name: name,        
            email: user.email, 
            body: body
        };
        try {
            const created = await addComment(newComment);
            setComments(prev => [...prev, created]);
        } catch (err) {
            console.error(err);
            alert("Error adding comment");
        }
    };

    const handleRemove = async (id, ownerEmail) => {
        if (!user || ownerEmail !== user.email) {
            alert("Unauthorized");
            return;
        }
        if (!window.confirm("Delete comment?")) return;

        try {
            await deleteComment(id);
            setComments(prev => prev.filter(c => c.id !== id));
        } catch (err) {
            console.error(err);
            alert("Error deleting comment");
        }
    };

    const handleUpdate = async (id, fieldsToUpdate) => {
        try {
            const oldComment = comments.find(c => c.id === id);
            const updatedComment = { ...oldComment, ...fieldsToUpdate };
            
            await updateComment(id, updatedComment);
            setComments(prev => prev.map(c => c.id === id ? updatedComment : c));
        } catch (err) {
            console.error(err);
            alert("Error updating comment");
        }
    };

    if (loading) return <p>Loading comments...</p>;

    return (
        <div className="comment-section">
            <h4>Comments</h4>
            <ul className="comment-section-list">
                {comments.length === 0 && <p className="comment-section-empty">No comments found.</p>}
                
                {comments.map((comment) => (
                    <CommentItem 
                        key={comment.id}
                        comment={comment}
                        isOwner={user && comment.email === user.email} 
                        onUpdate={handleUpdate}
                        onDelete={handleRemove}
                    />
                ))}
            </ul>

            {user && <AddComment onAdd={handleAdd} />}
        </div>
    );
}

export default CommentsSection;