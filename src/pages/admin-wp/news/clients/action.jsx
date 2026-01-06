import axios, {
  getPaginationResponse,
  getTokenFromState,
  tokenHeader,
} from "../../../../core/axios_config";
import {
  ADD_NEWS_SUCCESS,
  DELETE_NEWS_SUCCESS,
  GET_NEWS_SUCCESS,
  LIST_NEWS_SUCCESS,
  NEWS_LOADING,
  UPDATE_NEWS_SUCCESS,
} from "./state";

export const NEWS_BASE_URL = "/admin-wp/news";

export const newRequestLoading = (loading = true) => ({
  type: NEWS_LOADING,
  payload: loading,
});

/**
 * ========================================================================================================
 *                                                LIST NEWS
 * ========================================================================================================
 */

export const listNews =
  ({ page = 1, limit = 20 }) =>
  async (dispatch, state) => {
    const publicNewsUrl = "/news";
    const getUrl = publicNewsUrl.concat("?page=", page, "&limit=", limit);
    return axios
      .get(getUrl)
      .then((response) => {
        const { data } = response;
        dispatch(listNewsSuccess(data?.data, getPaginationResponse(data)));
      })
      .catch((error) => {
        console.log(error);
      });
  };

const listNewsSuccess = (data, pagination) => {
  return {
    type: LIST_NEWS_SUCCESS,
    payload: {
      data,
      pagination,
    },
  };
};

/**
 * ========================================================================================================
 *                                                GET NEWS
 * ========================================================================================================
 */

export const getNews =
  ({ page = 1, limit = 20 }) =>
  async (dispatch, state) => {
    const token = getTokenFromState(state);
    // const token = "";
    const getUrl = NEWS_BASE_URL.concat("?page=", page, "&limit=", limit);
    return axios
      .get(getUrl, tokenHeader(token))
      .then((response) => {
        const { data } = response;
        dispatch(getNewsSuccess(data?.data, getPaginationResponse(data)));
      })
      .catch((error) => {
        console.log(error);
      });
  };

const getNewsSuccess = (data, pagination) => {
  return {
    type: GET_NEWS_SUCCESS,
    payload: {
      data,
      pagination,
    },
  };
};

/**
 * ========================================================================================================
 *                                                ADD NEWS
 * ========================================================================================================
 */

export const addNews = (payload) => async (dispatch, state) => {
  console.log({ state });
  const token = getTokenFromState(state);
  console.log({ token });
  // const token = "";
  console.log(payload);
  dispatch(newRequestLoading());
  return axios
    .post(NEWS_BASE_URL, payload, tokenHeader(token, true))
    .then((response) => {
      const { data } = response;
      dispatch(addNewsSuccess(data));
      return response;
    })
    .catch((err) => {
      console.log(err);
      return err;
    });
};

const addNewsSuccess = (payload) => {
  return {
    type: ADD_NEWS_SUCCESS,
    payload,
  };
};

/**
 * ========================================================================================================
 *                                                UPDATE NEWS
 * ========================================================================================================
 */

export const updateNews = (payload, id) => async (dispatch, state) => {
  const token = getTokenFromState(state);
  dispatch(newRequestLoading());
  return axios
    .put(NEWS_BASE_URL.concat("/", id), payload, tokenHeader(token, true))
    .then((response) => {
      const { data } = response;
      dispatch(updateNewsSuccess(data));
      return response;
    })
    .catch((err) => {
      console.log(err);
    });
};

const updateNewsSuccess = (payload) => {
  return {
    type: UPDATE_NEWS_SUCCESS,
    payload,
  };
};

/**
 * ========================================================================================================
 *                                                DELETE NEWS
 * ========================================================================================================
 */

export const deleteNews = (id) => async (dispatch, state) => {
  const token = getTokenFromState(state);
  return axios
    .delete(NEWS_BASE_URL.concat("/", id), tokenHeader(token))
    .then((response) => {
      const { data } = response;
      dispatch(deleteNewsSuccess(data));
      return response;
    });
};

const deleteNewsSuccess = (payload) => {
  return {
    type: DELETE_NEWS_SUCCESS,
    payload,
  };
};
