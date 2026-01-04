// src/components/posts/CommentsSection.jsx
import { useComments } from "../../../hooks/useComments";
import CommentItem from "./comment-item";
import AddComment from "./add-comment";

// --- השינוי: ייבוא הקומפוננטות הגנריות ---
import SearchContainer from "../../search/search-general-container";
import SelectContainer from "../../select/select-general-container";

function CommentsSection({ postId, userId }) {
    // 1. שימוש בהוק
    const { 
        comments, 
        loading, 
        myEmail, 
        actions, 
        filterState 
    } = useComments(postId, userId);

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
                    search={filterState.search}
                    setSearch={filterState.setSearch}
                    searchCriterion={filterState.searchCriterion}
                    setSearchCriterion={filterState.setSearchCriterion}
                />
                <SelectContainer setSelectCriterion={filterState.setSelectCriterion} />
            </div>

            {/* --- רשימת התגובות --- */}
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {comments.length === 0 && <p style={{color: "gray"}}>No comments found.</p>}
                
                {comments.map((comment) => (
                    <CommentItem 
                        key={comment.id}
                        comment={comment}
                        isOwner={comment.email === myEmail} // הבדיקה עוברת כ-Prop
                        onUpdate={actions.update}
                        onDelete={actions.remove}
                    />
                ))}
            </ul>

            {/* --- הוספת תגובה --- */}
            {/* הורדנו את הלוגיקה המיותרת. AddComment כבר מכיל input וכפתור */}
            <AddComment onAdd={actions.add} />
        </div>
    );
}

export default CommentsSection;