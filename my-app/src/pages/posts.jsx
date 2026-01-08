import { useState, useEffect } from "react";
import { useUser } from "../context/user-context";

import PostsActions from "../components/post/posts-actions"
import PostsList from "../components/post/post-list";
import '../styles/posts/posts.css';

import { 
    getAllPosts, 
    addPost, 
    deletePost, 
    updatePost,
    getCommentsByPost, 
    deleteComment      
} from "../api/posts";

function Posts() {
    const { user } = useUser();
    const userId = user ? user.id : null;

    const [posts, setPosts] = useState([]);
    const [search, setSearch] = useState("");
    const [searchCriterion, setSearchCriterion] = useState('title');
    const [selectCriterion, setSelectCriterion] = useState('id');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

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

    const handleRemove = async (postId) => {
        if (!window.confirm("Are you sure? This will delete the post and all its comments.")) return;

        try {
            const comments = await getCommentsByPost(postId);
            const deletePromises = comments.map(comment => deleteComment(comment.id));
            await Promise.all(deletePromises);

            await deletePost(postId);

            setPosts(prev => prev.filter(p => p.id !== postId));
            
        } catch (err) {
            console.error("Error deleting post or comments:", err);
            alert("Failed to delete post and its data");
        }
    };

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

    return (
        <div className="posts-page">
            <h1>Posts Feed (Active User: {userId})</h1>
            
            {loading && <p className="posts-loading">Loading...</p>}
            {error && <p className="posts-error">{error}</p>}

            <PostsActions
                search={search}
                setSearch={setSearch}
                searchCriterion={searchCriterion}
                setSearchCriterion={setSearchCriterion}
                selectCriterion={selectCriterion}
                setSelectCriterion={setSelectCriterion}
                onAdd={handleAdd} 
            />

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