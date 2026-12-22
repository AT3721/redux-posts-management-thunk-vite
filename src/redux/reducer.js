import {
    FETCH_POSTS_REQUEST,
    FETCH_POSTS_SUCCESS,
    FETCH_POSTS_FAILURE,
    ADD_POST_SUCCESS,
    UPDATE_POST_SUCCESS,
    POST_ERROR,
} from "./action";

const initialState = {
    posts: [],
    loading: false,
    error: null,
};

export default function postReducer(state = initialState, action) {
    switch (action.type) {
        case FETCH_POSTS_REQUEST:
            return { ...state, loading: true, error: null };
        case FETCH_POSTS_SUCCESS:
            return { ...state, loading: false, posts: action.payload };
        case FETCH_POSTS_FAILURE:
            return { ...state, loading: false, error: action.payload };
        case ADD_POST_SUCCESS:
            return { ...state, error: null, posts: [action.payload, ...state.posts] };
        case UPDATE_POST_SUCCESS: {
            const updated = action.payload;
            return {
                ...state,
                error: null,
                posts: state.posts.map((p) => (Number(p.id) === Number(updated.id) ? { ...p, ...updated } : p)),
            };
        }
        case POST_ERROR:
            return { ...state, error: action.payload };
        default:
            return state;
    }
}