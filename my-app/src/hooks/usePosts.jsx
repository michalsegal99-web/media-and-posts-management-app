// src/hooks/usePosts.js
import { useState, useEffect } from "react";
// שים לב: אנחנו מייבאים את getAllPosts במקום getPostsByUser
import { getAllPosts, addPost, deletePost, updatePost } from "../api/posts";

export function usePosts(activeUserId) {
    // --- State Variables ---
    const [posts, setPosts] = useState([]);
    
    // חיפוש ומיון
    const [search, setSearch] = useState("");
    const [searchCriterion, setSearchCriterion] = useState('title'); // ברירת מחדל: לפי כותרת
    const [selectCriterion, setSelectCriterion] = useState('id');    // ברירת מחדל: לפי ID
    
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
    }, []); // רץ רק פעם אחת בטעינת הדף

    // --- 2. Add Post (POST) ---
    const add = async (title, body) => {
        // יצירת האובייקט החדש עם השיוך למשתמש הפעיל
        const newPostData = {
            userId: Number(activeUserId), // המשתמש שגולש כרגע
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
    const remove = async (id) => {
        try {
            await deletePost(id);
            setPosts(prev => prev.filter(p => p.id !== id));
        } catch (err) {
            console.error("Error deleting post:", err);
            alert("Failed to delete post");
        }
    };

    // --- 4. Update Post (PUT) ---
    const update = async (id, updatedFields) => {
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

    // --- Return Values ---
    return {
        posts: processedPosts, // הרשימה המוכנה לתצוגה
        loading,
        error,
        actions: {
            add,
            remove,
            update
        },
        filterState: {
            search,
            setSearch,
            searchCriterion,
            setSearchCriterion, // כאן יהיו רק 'id' ו-'title'
            selectCriterion,
            setSelectCriterion
        }
    };
}