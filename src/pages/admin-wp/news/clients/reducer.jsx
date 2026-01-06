import {
  NEWS_LOADING,
  ADD_NEWS_SUCCESS,
  GET_NEWS_SUCCESS,
  LIST_NEWS_SUCCESS,
  ADD_NEWS_FAILED,
  DELETE_NEWS_FAILED,
  DELETE_NEWS_SUCCESS,
  GET_NEWS_FAILED,
  LIST_NEWS_FAILED,
  UPDATE_NEWS_FAILED,
  UPDATE_NEWS_SUCCESS,
} from "./state";

const initialState = {
  loading: false,
  data: null,
  pagination: null,
  list: null,
};

const newsReducer = (state = initialState, { type, payload }) => {
  switch (type) {
    case NEWS_LOADING:
      return {
        ...state,
        loading: payload,
      };
    case LIST_NEWS_SUCCESS:
      return {
        ...state,
        loading: false,
        list: payload.data,
        pagination: payload.pagination
      };

    case GET_NEWS_SUCCESS:
      return {
        ...state,
        loading: false,
        data: payload?.data,
        pagination: payload?.pagination,
      };
    case GET_NEWS_FAILED:
    case LIST_NEWS_FAILED:
    case ADD_NEWS_FAILED:
    case ADD_NEWS_SUCCESS:
    case UPDATE_NEWS_FAILED:
    case UPDATE_NEWS_SUCCESS:
    case DELETE_NEWS_FAILED:
    case DELETE_NEWS_SUCCESS:
      return {
        ...state,
        loading: false,
      };

    default:
      return state;
  }
};

export default newsReducer;
