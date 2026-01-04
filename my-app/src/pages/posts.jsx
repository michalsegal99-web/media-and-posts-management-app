// src/pages/posts.jsx
import { useParams } from "react-router-dom";

// ייבוא קומפוננטות ספציפיות לפוסטים
import PostsList from "../components/post/post-list";
import AddPost from "../components/post/add-post"; 

// --- שינוי: ייבוא הקומפוננטות הגנריות (General) ---
// וודאי שהנתיבים תואמים לאיפה ששמרת את הקבצים הגנריים
import SearchContainer from "../components/search/search-general-container"; 
import SelectContainer from "../components/select/select-general-container";

// ייבוא ההוק
import { usePosts } from "../hooks/usePosts";

function Posts() {
    // כאן ה-userId משמש כ"משתמש הפעיל" (מי שגולש כרגע)
    const { userId } = useParams();
    
    // שימוש בהוק - מקבלים את הפוסטים (של כולם) ואת הפעולות
    const { 
        posts, 
        actions, 
        filterState 
    } = usePosts(userId);

    return (
        <div style={{ padding: "20px" }}>
            <h1>Posts Feed (Active User: {userId})</h1>
            
            <div className="controls" style={{ 
                marginBottom: "20px", display: "flex", gap: "20px", 
                alignItems: "center", flexWrap: "wrap", borderBottom: "1px solid #eee", paddingBottom: "20px"
            }}>
                {/* שימוש בקומפוננטת החיפוש הגנרית (ID / Title) */}
                <SearchContainer 
                    search={filterState.search} 
                    setSearch={filterState.setSearch}
                    searchCriterion={filterState.searchCriterion}
                    setSearchCriterion={filterState.setSearchCriterion}
                />

                {/* שימוש בקומפוננטת המיון הגנרית (ID / Title) */}
                <SelectContainer setSelectCriterion={filterState.setSelectCriterion} />

                {/* כפתור הוספה - משתמש ב-activeUserId מתוך ההוק כדי לשייך את הפוסט */}
                <AddPost onAdd={actions.add} />
            </div>

            {/* רשימת הפוסטים */}
            <PostsList 
                posts={posts} 
                deletePost={actions.remove}
                updatePost={actions.update}
                activeUserId={userId} // חשוב! מעבירים את המזהה כדי שנדע למי מותר לערוך
            />
        </div>
    );
}

export default Posts;