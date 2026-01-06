import { AUTH_LOGIN_SUCCESS, AUTH_LOGOUT_SUCCESS } from "./state";

const initialState = {
  loading: false,
  user: null,
  token: null,
};

export const authReducer = (state = initialState, { type, payload }) => {
  switch (type) {
    case AUTH_LOGIN_SUCCESS:
      return {
        ...state,
        user: payload.user,
        token: payload.token,
      };
    case AUTH_LOGOUT_SUCCESS:
      return {
        ...state,
        user: null,
        token: null,
      };
    default:
      return state;
  }
};
