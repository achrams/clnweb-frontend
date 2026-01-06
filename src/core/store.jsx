import storage from "redux-persist/lib/storage";
import {
  legacy_createStore as createStore,
  applyMiddleware,
  combineReducers,
} from "redux";
import { thunk } from "redux-thunk";
import { persistReducer, persistStore } from "redux-persist";
import { authReducer } from "../pages/auth/client/reducer";
import newsReducer from "../pages/admin-wp/news/clients/reducer";

export const GLOBAL_REQUEST_LOADING = "GLOBAL/REQUEST LOADING";

/**
 * ========================================== GLOBAL ACTIOB ==========================================
 */

export const RequestLoading = (payload = true) => {
  return {
    type: GLOBAL_REQUEST_LOADING,
    payload,
  };
};

/**
 * ========================================== GLOBAL REDUCER ==========================================
 */

const initialState = {
  loading: false,
};

const globalReducer = (state = initialState, { type, payload }) => {
  // define use case skenario
  switch (type) {
    case GLOBAL_REQUEST_LOADING:
      return {
        ...state,
        loading: payload,
      };
    default:
      return state;
  }
};

/**
 * ========================================== REDUCER & STORE CONFIG ==========================================
 */

const combineReducer = combineReducers({
  globalReducer,
  auth: authReducer,
  news: newsReducer,
});

const persistedReducer = persistReducer(
  {
    key: "ladara-storage",
    storage,
    whitelist: ["auth"],
  },
  combineReducer
);

export const store = createStore(persistedReducer, applyMiddleware(thunk));
export const persistor = persistStore(store);
