import axios from "axios";

const BASE_URL = import.meta.env.VITE_BASE_URL;

export default axios.create({
  baseURL: String(BASE_URL).concat("/api"),
});

export const tokenHeader = (token, multipart = false, ...rest) => {
  const headers = {
    Authorization: "Bearer " + token,
  };
  if (multipart) {
    headers["Content-Type"] = "multipart/form-data";
  }
  return {
    headers,
    ...rest,
  };
};

export const getTokenFromState = (state) => {
  const { token } = state()["auth"];
  return token;
};

export const getPaginationResponse = (response) => {
  return {
    page: response?.page,
    limit: response?.limit,
    total_data: response?.total_data,
    total_page: response?.total_page,
  };
};
