const NEW_DRAFT_KEY = "draft:new";
const editDraftKey = (id) => `draft:post:${id}`;

export function loadDraft(key) {
    try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : null;
    } catch {
        return null;
    }
}

export function saveDraft(key, data) {
    try {
        localStorage.setItem(key, JSON.stringify({ ...data, updatedAt: Date.now() }));
    } catch {
        // Bỏ qua lỗi quota/storage
    }
}

export function clearDraft(key) {
    try {
        localStorage.removeItem(key);
    } catch {
        // Bỏ qua lỗi storage
    }
}

export { NEW_DRAFT_KEY, editDraftKey };