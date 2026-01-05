// src/components/posts/CommentsSection.jsx
import { useState, useEffect } from "react";

// ייבוא פונקציות ה-API ישירות
import { getCommentsByPost, addComment, deleteComment, updateComment } from "../../../api/posts";

// ייבוא קומפוננטות UI
import CommentItem from "./comment-item";
import AddComment from "./add-comment";
import SearchContainer from "../../../components/shared/search/search-general-container"; 
import SelectContainer from "../../../components/shared/select/select-general-container";

function CommentsSection({ postId, userId }) {
    // --- State Variables (הועתקו מההוק) ---
    const [comments, setComments] = useState([]);
    const [loading, setLoading] = useState(false);

    // חיפוש ומיון
    const [search, setSearch] = useState("");
    // ברירת מחדל לחיפוש לפי גוף ההודעה. הוספתי הערה בהמשך למה זה חשוב.
    const [searchCriterion, setSearchCriterion] = useState('body'); 
    const [selectCriterion, setSelectCriterion] = useState('id');

    // מזהה ייחודי למשתמש הנוכחי
    const myEmail = `user${userId}@test.com`;

    // --- 1. Load Data (GET) ---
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

    // --- 2. Add Comment (POST) ---
    const handleAdd = async (body) => {
        const newComment = {
            postId,
            name: `User ${userId}`,
            email: myEmail,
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

    // --- 3. Remove Comment (DELETE) ---
    const handleRemove = async (id, ownerEmail) => {
        // בדיקת הרשאות בצד לקוח
        if (ownerEmail !== myEmail) {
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

    // --- 4. Update Comment (PUT) ---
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

    // --- 5. Filter & Sort Logic ---
    const processedComments = [...comments]
        .filter(comment => {
            if (!search) return true;
            const val = search.toLowerCase();
            
            // הקומפוננטה הגנרית מחזירה 'title', אבל לתגובות אין כותרת.
            // לכן אנחנו מתייחסים ל-'title' כאל חיפוש ב-'body'.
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
            // מיון לפי אימייל (אופציונלי, אם כי ה-Select הגנרי תומך כרגע רק ב-ID ו-Title)
            if (selectCriterion === 'email') return a.email.localeCompare(b.email); 
            return 0;
        });

    // --- Render ---
    if (loading) return <p>Loading comments...</p>;

    return (
        <div style={{ 
            marginTop: "15px", 
            borderTop: "1px solid #e5e7eb", 
            paddingTop: "15px",
            backgroundColor: "#fff"
        }}>
            <h4 style={{ margin: "0 0 10px 0" }}>Comments</h4>

            {/* --- שימוש בקומפוננטות הגנריות לחיפוש ומיון --- */}
            <div style={{ display: "flex", gap: "10px", marginBottom: "10px", flexWrap: "wrap" }}>
                <SearchContainer 
                    search={search}
                    setSearch={setSearch}
                    searchCriterion={searchCriterion}
                    setSearchCriterion={setSearchCriterion}
                />
                <SelectContainer setSelectCriterion={setSelectCriterion} />
            </div>

            {/* --- רשימת התגובות --- */}
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {processedComments.length === 0 && <p style={{color: "gray"}}>No comments found.</p>}
                
                {processedComments.map((comment) => (
                    <CommentItem 
                        key={comment.id}
                        comment={comment}
                        isOwner={comment.email === myEmail} // הבדיקה עוברת כ-Prop
                        onUpdate={handleUpdate}
                        onDelete={handleRemove}
                    />
                ))}
            </ul>

            {/* --- הוספת תגובה --- */}
            <AddComment onAdd={handleAdd} />
        </div>
    );
}

export default CommentsSection;
