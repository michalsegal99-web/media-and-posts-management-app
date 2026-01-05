// src/pages/posts.jsx
import { useState, useEffect } from "react"; // הוספת React Hooks
import { useParams } from "react-router-dom";
import Header from '../components/shared/header';

// ייבוא קומפוננטות UI
import PostsList from "../components/post/post-list";
import AddPost from "../components/post/add-post";
import SearchContainer from "../components/shared/search/search-general-container";
import SelectContainer from "../components/shared/select/select-general-container";
import PostsActions from "../components/post/posts-actions";

// ייבוא פונקציות ה-API ישירות לכאן (במקום להוק)
import { getAllPosts, addPost, deletePost, updatePost } from "../api/posts";

function Posts() {
    // ה-userId משמש כ"משתמש הפעיל" (מי שגולש כרגע)
    const { userId } = useParams();

    // --- State Variables (הועתק מההוק) ---
    const [posts, setPosts] = useState([]);

    // חיפוש ומיון
    const [search, setSearch] = useState("");
    const [searchCriterion, setSearchCriterion] = useState('title');
    const [selectCriterion, setSelectCriterion] = useState('id');

    // סטטוסים
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // --- 1. Load Data (GET ALL) ---
    useEffect(() => {
        async function loadData() {
            setLoading(true);
            try {
                // מביאים את כל הפוסטים של כל המשתמשים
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
    }, []); // רץ רק פעם אחת

    // --- 2. Add Post (POST) ---
    const handleAdd = async (title, body) => {
        // יצירת האובייקט החדש עם השיוך למשתמש הפעיל
        const newPostData = {
            userId: Number(userId), // המשתמש שגולש כרגע
            title,
            body
        };

        try {
            const createdPost = await addPost(newPostData);
            // הוספה לראש הרשימה
            setPosts(prev => [createdPost, ...prev]);
        } catch (err) {
            console.error("Error adding post:", err);
            alert("Error adding post");
        }
    };

    // --- 3. Remove Post (DELETE) ---
    const handleRemove = async (id) => {
        try {
            await deletePost(id);
            setPosts(prev => prev.filter(p => p.id !== id));
        } catch (err) {
            console.error("Error deleting post:", err);
            alert("Failed to delete post");
        }
    };

    // --- 4. Update Post (PUT) ---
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
            if (selectCriterion === 'id') {
                return a.id - b.id;
            }
            if (selectCriterion === 'title') {
                return a.title.localeCompare(b.title);
            }
            return 0;
        });

    // --- Render ---
    return (
        <div style={{ padding: "20px" }}>
            <Header />
            <h1>Posts Feed (Active User: {userId})</h1>

            {loading && <p>Loading...</p>}
            {error && <p style={{ color: 'red' }}>{error}</p>}

            <PostsActions
                search={search}
                setSearch={setSearch}
                searchCriterion={searchCriterion}
                setSearchCriterion={setSearchCriterion}
                setSelectCriterion={setSelectCriterion}
                handleAdd={handleAdd}
            />

            {/* רשימת הפוסטים */}
            <PostsList
                posts={processedPosts}
                deletePost={handleRemove}
                updatePost={handleUpdate}
                activeUserId={userId} // חשוב! מעבירים את המזהה כדי שנדע למי מותר לערוך
            />
        </div>
    );
}

export default Posts;
