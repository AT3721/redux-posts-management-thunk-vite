import axios from "axios";

export const FETCH_POSTS_REQUEST = "FETCH_POSTS_REQUEST";
export const FETCH_POSTS_SUCCESS = "FETCH_POSTS_SUCCESS";
export const FETCH_POSTS_FAILURE = "FETCH_POSTS_FAILURE";

export const ADD_POST_SUCCESS = "ADD_POST_SUCCESS";
export const UPDATE_POST_SUCCESS = "UPDATE_POST_SUCCESS";
export const POST_ERROR = "POST_ERROR";

const API_URL = "https://jsonplaceholder.typicode.com/posts";

export const fetchPosts = () => async (dispatch) => {
    dispatch({ type: FETCH_POSTS_REQUEST });
    try {
        const res = await axios.get(`${API_URL}?_limit=10`);
        dispatch({ type: FETCH_POSTS_SUCCESS, payload: res.data });
    } catch (err) {
        dispatch({
            type: FETCH_POSTS_FAILURE,
            payload: err.message || "Không tải được danh sách bài viết",
        });
    }
};

export const addPost = (postData) => async (dispatch) => {
    try {
        const res = await axios.post(API_URL, postData);
        const created = {
            ...postData,
            id: res.data?.id ?? Date.now(),
        };
        dispatch({ type: ADD_POST_SUCCESS, payload: created });
        return { ok: true };
    } catch (err) {
        const msg = err.message || "Tạo bài viết thất bại";
        dispatch({ type: POST_ERROR, payload: msg });
        return { ok: false, error: msg };
    }
};

export const updatePost = (id, postData) => async (dispatch) => {
    try {
        if (Number(id) <= 100) {
            await axios.put(`${API_URL}/${id}`, { id, ...postData });
        }
        dispatch({
            type: UPDATE_POST_SUCCESS,
            payload: { id: Number(id), ...postData },
        });
        return { ok: true };
    } catch (err) {
        const msg = err.message || "Cập nhật bài viết thất bại";
        dispatch({ type: POST_ERROR, payload: msg });
        return { ok: false, error: msg };
    }
};