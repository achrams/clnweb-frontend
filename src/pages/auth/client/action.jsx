import axios, { tokenHeader } from "../../../core/axios_config";
import { RequestLoading } from "../../../core/store";
import { AUTH_LOGIN_SUCCESS, AUTH_LOGOUT_SUCCESS } from "./state";

export const authLogin = (payload) => async (dispatch) => {
  try {
    dispatch(RequestLoading());
    const response = await axios.post("/login", payload);
    const { data } = response;
    console.log(data);
    dispatch(setTokenLogin(data.user, data.token.token));
    return response;
  } catch (error) {
    console.log(error);
  }
};

export const authLogout = () => {
  return {
    type: AUTH_LOGOUT_SUCCESS,
  };
};

const setTokenLogin = (user, token) => {
  return {
    type: AUTH_LOGIN_SUCCESS,
    payload: {
      user,
      token,
    },
  };
};
