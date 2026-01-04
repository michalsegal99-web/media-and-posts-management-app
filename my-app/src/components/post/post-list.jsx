import Post from "./post"; // הקומפוננטה של פוסט בודד

function PostsList({ posts, deletePost, updatePost, activeUserId }) {
    
    // בדיקה אם המערך ריק או לא קיים
    if (!posts || posts.length === 0) {
        return (
            <div style={{ textAlign: "center", marginTop: "20px", color: "#888" }}>
                No posts found.
            </div>
        );
    }

    return (
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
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