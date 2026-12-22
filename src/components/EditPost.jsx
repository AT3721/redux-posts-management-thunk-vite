import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";
import { updatePost } from "../redux/action";
import {
    clearDraft,
    editDraftKey,
    loadDraft,
    saveDraft,
} from "../utils/draftStorage";
import "../styles/Posts.css";

export default function EditPost() {
    const { id } = useParams();
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const key = editDraftKey(id);
    const existingPost = useSelector((state) =>
        state.posts.find((p) => Number(p.id) === Number(id))
    );

    const [draft] = useState(() => loadDraft(key));
    const [title, setTitle] = useState(
        () => draft?.title ?? existingPost?.title ?? ""
    );
    const [body, setBody] = useState(
        () => draft?.body ?? existingPost?.body ?? ""
    );
    const [syncedId, setSyncedId] = useState(null);
    const [submitting, setSubmitting] = useState(false);

    // Đồng bộ dữ liệu gốc khi store tải xong (nếu chưa có bản nháp)
    if (!draft && existingPost && syncedId !== existingPost.id) {
        setSyncedId(existingPost.id);
        setTitle(existingPost.title);
        setBody(existingPost.body);
    }

    useEffect(() => {
        if (title !== "" || body !== "") {
            saveDraft(key, { title, body });
        }
    }, [key, title, body]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!title.trim() || !body.trim()) return;

        setSubmitting(true);
        const result = await dispatch(
            updatePost(id, { title: title.trim(), body: body.trim() })
        );
        setSubmitting(false);

        if (result.ok) {
            clearDraft(key);
            alert("Cập nhật bài viết thành công!");
            navigate("/");
        } else {
            alert(`Lỗi: ${result.error}. Bản nháp vẫn được giữ lại.`);
        }
    };

    const handleRestoreOriginal = () => {
        clearDraft(key);
        setSyncedId(existingPost?.id ?? null);
        setTitle(existingPost?.title ?? "");
        setBody(existingPost?.body ?? "");
    };

    return (
        <div className="posts-page">
            <div className="posts-header">
                <h2>Edit Post</h2>
                <Link className="btn btn-ghost" to="/">
                    Về danh sách
                </Link>
            </div>

            {draft && <p className="draft-note">Đang làm tiếp từ bản nháp đã lưu.</p>}
            {!existingPost && !draft && (
                <p className="error-box">
                    Không tìm thấy bài viết #{id} trong store. Bạn có thể quay về trang
                    danh sách.
                </p>
            )}

            <form className="post-form" onSubmit={handleSubmit}>
                <label>
                    Title
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                    />
                </label>

                <label>
                    Content
                    <textarea
                        rows="6"
                        value={body}
                        onChange={(e) => setBody(e.target.value)}
                        required
                    />
                </label>

                <div className="form-actions">
                    <button className="btn btn-primary" type="submit" disabled={submitting}>
                        {submitting ? "Saving..." : "Save"}
                    </button>
                    {existingPost && (
                        <button
                            className="btn btn-ghost"
                            type="button"
                            onClick={handleRestoreOriginal}
                        >
                            Khôi phục bản gốc
                        </button>
                    )}
                </div>
            </form>
        </div>
    );
}