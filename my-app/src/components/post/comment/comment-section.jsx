import { useState, useEffect } from "react";
import { getCommentsByPost, addComment, deleteComment, updateComment } from "../../../api/posts";
import { useUser } from "../../../context/user-context";

import CommentItem from "./comment-item";
import AddComment from "./add-comment";
import SearchContainer from "../../../components/shared/search/search-general-container"; 
import SelectContainer from "../../../components/shared/select/select-general-container";
import '../../../styles/posts/comment-section.css';

function CommentsSection({ postId }) {
    const { user } = useUser();

    const [comments, setComments] = useState([]);
    const [loading, setLoading] = useState(false);

    const [search, setSearch] = useState("");
    const [searchCriterion, setSearchCriterion] = useState('body'); 
    const [selectCriterion, setSelectCriterion] = useState('id');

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

    const handleAdd = async (body) => {
        if (!user) {
            alert("Must be logged in to comment");
            return;
        }

        const newComment = {
            postId,
            name: user.name,   
            email: user.email, 
            body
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
            alert("Unauthorized: You can only delete your own comments.");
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

    const handleUpdate = async (id, newBody) => {
        try {
            const oldComment = comments.find(c => c.id === id);
            const updatedComment = { ...oldComment, body: newBody };
            
            await updateComment(id, updatedComment);
            setComments(prev => prev.map(c => c.id === id ? updatedComment : c));
        } catch (err) {
            console.error(err);
            alert("Error updating comment");
        }
    };

    const processedComments = [...comments]
        .filter(comment => {
            if (!search) return true;
            const val = search.toLowerCase();
            
            if (searchCriterion === 'body' || searchCriterion === 'title') { 
                return comment.body.toLowerCase().includes(val);
            }
            if (searchCriterion === 'email') {
                return comment.email.toLowerCase().includes(val);
            }
            if (searchCriterion === 'id') {
                return comment.id.toString().includes(val);
            }
            return true;
        })
        .sort((a, b) => {
            if (selectCriterion === 'id') return a.id - b.id;
            if (selectCriterion === 'email') return a.email.localeCompare(b.email); 
            return 0;
        });

    if (loading) return <p>Loading comments...</p>;

    return (
        <div className="comment-section">
            <h4>Comments</h4>

            <div className="comment-section-controls">
                <SearchContainer 
                    search={search}
                    setSearch={setSearch}
                    searchCriterion={searchCriterion}
                    setSearchCriterion={setSearchCriterion}
                />
                <SelectContainer setSelectCriterion={setSelectCriterion} />
            </div>

            <ul className="comment-section-list">
                {processedComments.length === 0 && <p className="comment-section-empty">No comments found.</p>}
                
                {processedComments.map((comment) => (
                    <CommentItem 
                        key={comment.id}
                        comment={comment}
                        isOwner={user && comment.email === user.email} 
                        onUpdate={handleUpdate}
                        onDelete={handleRemove}
                    />
                ))}
            </ul>

            {/* מציגים את אפשרות ההוספה רק אם המשתמש מחובר */}
            {user && <AddComment onAdd={handleAdd} />}
        </div>
    );
}

export default CommentsSection;