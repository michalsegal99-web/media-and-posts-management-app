import { useState, useEffect } from "react";
import { useUser } from "../context/user-context";

// ייבוא הקומפוננטות
import PostsList from "../components/post/post-list";
import AddPost from "../components/post/add-post"; 
import SearchContainer from "../components/shared/search/search-general-container"; 
import SelectContainer from "../components/shared/select/select-general-container";

// --- שינוי 1: ייבוא פונקציות נוספות לטיפול בתגובות ---
import { 
    getAllPosts, 
    addPost, 
    deletePost, 
    updatePost,
    getCommentsByPost, // ייבוא חדש
    deleteComment      // ייבוא חדש
} from "../api/posts";

function Posts() {
    const { user } = useUser();
    const userId = user ? user.id : null;

    // --- State ---
    const [posts, setPosts] = useState([]);
    const [search, setSearch] = useState("");
    const [searchCriterion, setSearchCriterion] = useState('title');
    const [selectCriterion, setSelectCriterion] = useState('id');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // --- 1. Load Data ---
    useEffect(() => {
        async function loadData() {
            setLoading(true);
            try {
                const data = await getAllPosts();
                setPosts(data);
                setError(null);
            } catch (err) {
                console.error("Error loading posts:", err);
                setError("Failed to load posts");
            } finally {
                setLoading(false);
            }
        }
        loadData();
    }, []); 

    // --- 2. Add Post ---
    const handleAdd = async (title, body) => {
        if (!userId) {
            alert("You must be logged in to add a post");
            return;
        }

        const newPostData = {
            userId: userId,
            title,
            body
        };

        try {
            const createdPost = await addPost(newPostData);
            setPosts(prev => [createdPost, ...prev]);
        } catch (err) {
            console.error("Error adding post:", err);
            alert("Error adding post");
        }
    };

    // --- 3. Remove Post & Its Comments (Cascade Delete) ---
    const handleRemove = async (postId) => {
        if (!window.confirm("Are you sure? This will delete the post and all its comments.")) return;

        try {
            // שלב א': שליפת כל התגובות של הפוסט הזה
            const comments = await getCommentsByPost(postId);

            // שלב ב': מחיקת כל התגובות במקביל
            // אנחנו יוצרים מערך של הבטחות (Promises) למחיקה
            const deletePromises = comments.map(comment => deleteComment(comment.id));
            
            // Promise.all מחכה שכל המחיקות יסתיימו לפני שממשיכים
            await Promise.all(deletePromises);

            // שלב ג': מחיקת הפוסט עצמו (רק אחרי שהתגובות נמחקו)
            await deletePost(postId);

            // שלב ד': עדכון התצוגה
            setPosts(prev => prev.filter(p => p.id !== postId));
            
        } catch (err) {
            console.error("Error deleting post or comments:", err);
            alert("Failed to delete post and its data");
        }
    };

    // --- 4. Update Post ---
    const handleUpdate = async (id, updatedFields) => {
        try {
            const oldPost = posts.find(p => p.id === id);
            if (!oldPost) return;

            const newPostData = { ...oldPost, ...updatedFields };

            await updatePost(id, newPostData);
            setPosts(prev => prev.map(p => p.id === id ? newPostData : p));
        } catch (err) {
            console.error("Error updating post:", err);
            alert("Failed to update post");
        }
    };

    // --- 5. Filter & Sort Logic ---
    const processedPosts = [...posts]
        .filter(post => {
            if (!search) return true;
            const searchValue = search.toLowerCase();

            if (searchCriterion === 'title') {
                return post.title.toLowerCase().includes(searchValue);
            }
            if (searchCriterion === 'id') {
                return post.id.toString().includes(searchValue);
            }
            return true;
        })
        .sort((a, b) => {
            if (selectCriterion === 'id') return a.id - b.id;
            if (selectCriterion === 'title') return a.title.localeCompare(b.title);
            return 0;
        });

    // --- Render ---
    return (
        <div style={{ padding: "20px" }}>
            <h1>Posts Feed (Active User: {userId})</h1>
            
            {loading && <p>Loading...</p>}
            {error && <p style={{color: 'red'}}>{error}</p>}

            <div className="controls" style={{ 
                marginBottom: "20px", display: "flex", gap: "20px", 
                alignItems: "center", flexWrap: "wrap", borderBottom: "1px solid #eee", paddingBottom: "20px"
            }}>
                <SearchContainer 
                    search={search} 
                    setSearch={setSearch}
                    searchCriterion={searchCriterion}
                    setSearchCriterion={setSearchCriterion}
                />

                <SelectContainer setSelectCriterion={setSelectCriterion} />
            </div>

            <AddPost onAdd={handleAdd} />

            <PostsList 
                posts={processedPosts} 
                deletePost={handleRemove}
                updatePost={handleUpdate}
                activeUserId={userId} 
            />
        </div>
    );
}

export default Posts;