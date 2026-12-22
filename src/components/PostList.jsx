import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { fetchPosts } from "../redux/action";
import { loadDraft, editDraftKey, NEW_DRAFT_KEY } from "../utils/draftStorage";
import "../styles/Posts.css";

export default function PostList() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { posts, loading, error } = useSelector((state) => state);

    useEffect(() => {
        if (posts.length === 0) {
            dispatch(fetchPosts());
        }
    }, [dispatch, posts.length]);

    const hasNewDraft = Boolean(loadDraft(NEW_DRAFT_KEY));

    return (
        <div className="posts-page">
            <div className="posts-header">
                <div>
                    <h2>Post</h2>
                    {hasNewDraft && <span className="draft-badge">Có bản nháp bài mới</span>}
                </div>
                <Link className="btn btn-primary" to="/create">
                    Add new Post
                </Link>
            </div>

            {loading && <p className="muted">Đang tải danh sách...</p>}
            {error && <p className="error-box">{error}</p>}

            <div className="post-list">
                {posts.map((post) => {
                    const hasEditDraft = Boolean(loadDraft(editDraftKey(post.id)));
                    return (
                        <article className="post-card" key={post.id}>
                            <div className="post-body">
                                <h3>
                                    {post.title}
                                    {hasEditDraft && <span className="draft-badge">Đang có nháp</span>}
                                </h3>
                                <p>{post.body}</p>
                            </div>
                            <button
                                className="btn btn-ghost"
                                onClick={() => navigate(`/edit/${post.id}`)}
                            >
                                Edit
                            </button>
                        </article>
                    );
                })}
            </div>
        </div>
    );
}