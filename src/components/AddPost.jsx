import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { addPost } from "../redux/action";
import { clearDraft, loadDraft, NEW_DRAFT_KEY, saveDraft } from "../utils/draftStorage";
import "../styles/Posts.css";

export default function AddPost() {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const saved = loadDraft(NEW_DRAFT_KEY);
    const [title, setTitle] = useState(saved?.title ?? "");
    const [body, setBody] = useState(saved?.body ?? "");
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        saveDraft(NEW_DRAFT_KEY, { title, body });
    }, [title, body]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!title.trim() || !body.trim()) return;

        setSubmitting(true);
        const result = await dispatch(addPost({ title: title.trim(), body: body.trim() }));
        setSubmitting(false);

        if (result.ok) {
            clearDraft(NEW_DRAFT_KEY);
            alert("Tạo bài viết thành công!");
            navigate("/");
        } else {
            alert(`Lỗi: ${result.error}. Bản nháp vẫn được giữ lại.`);
        }
    };

    const handleDiscardDraft = () => {
        clearDraft(NEW_DRAFT_KEY);
        setTitle("");
        setBody("");
    };

    return (
        <div className="posts-page">
            <div className="posts-header">
                <h2>New Post</h2>
                <Link className="btn btn-ghost" to="/">
                    Về danh sách
                </Link>
            </div>

            {saved && <p className="draft-note">Đã khôi phục bản nháp bài mới.</p>}

            <form className="post-form" onSubmit={handleSubmit}>
                <label>
                    Title
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Nhập tiêu đề"
                        required
                    />
                </label>

                <label>
                    Content
                    <textarea
                        rows="6"
                        value={body}
                        onChange={(e) => setBody(e.target.value)}
                        placeholder="Nhập nội dung"
                        required
                    />
                </label>

                <div className="form-actions">
                    <button className="btn btn-primary" type="submit" disabled={submitting}>
                        {submitting ? "Saving..." : "Add"}
                    </button>
                    <button className="btn btn-ghost" type="button" onClick={handleDiscardDraft}>
                        Xóa nháp
                    </button>
                </div>
            </form>
        </div>
    );
}