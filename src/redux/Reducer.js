import {
  ADMIN_LOGIN_REQUEST,
  ADMIN_LOGIN_SUCCESS,
  ADMIN_LOGIN_FAILURE,
  ADMIN_LOGOUT,
  ADMIN_REGISTER_REQUEST,
  ADMIN_REGISTER_SUCCESS,
  ADMIN_REGISTER_FAILURE,
} from "./ActionTypes";

const initialState = {
  loading: false,
  admin: null,
  token: localStorage.getItem("token") || null,
  error: null,
  registerSuccess: false,
};

const authReducer = (state = initialState, action) => {
  switch (action.type) {
    case ADMIN_LOGIN_REQUEST:
    case ADMIN_REGISTER_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
      };

    case ADMIN_LOGIN_SUCCESS:
      localStorage.setItem("token", action.payload.token);

      return {
        ...state,
        loading: false,
        admin: action.payload.user,
        token: action.payload.token,
        error: null,
      };

    case ADMIN_REGISTER_SUCCESS:
      return {
        ...state,
        loading: false,
        registerSuccess: true,
        error: null,
      };

    case ADMIN_LOGIN_FAILURE:
    case ADMIN_REGISTER_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };

    case ADMIN_LOGOUT:
      localStorage.removeItem("token");

      return {
        ...state,
        admin: null,
        token: null,
      };

    default:
      return state;
  }
};

export default authReducer;
