import Post from "./post";
import '../../styles/posts/post-list.css';

function PostsList({ posts, deletePost, updatePost }) {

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
                    deletePost={deletePost}
                    updatePost={updatePost}
                />
            ))}
        </div>
    );
}

export default PostsList;