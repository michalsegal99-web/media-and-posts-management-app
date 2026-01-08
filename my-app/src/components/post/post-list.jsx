import Post from "./post"; // הקומפוננטה של פוסט בודד
import '../../styles/posts/post-list.css';

function PostsList({ posts, deletePost, updatePost, activeUserId }) {
    
    // בדיקה אם המערך ריק או לא קיים
    if (!posts || posts.length === 0) {
        return (
            <div className="posts-list-empty">
                No posts found.
            </div>
        );
    }

    return (
        <div className="posts-list">
            {posts.map((post) => (
                <Post 
                    key={post.id} 
                    post={post}
                    
                    // העברת הפונקציות (מההוק -> לרשימה -> לפריט הבודד)
                    deletePost={deletePost}
                    updatePost={updatePost}
                    
                    // העברת המזהה כדי שנדע בתוך הפוסט אם זה "שלי" או לא
                    activeUserId={activeUserId} 
                />
            ))}
        </div>
    );
}

export default PostsList;