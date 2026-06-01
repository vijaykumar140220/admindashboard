import {
  ADMIN_LOGIN_REQUEST,
  ADMIN_LOGOUT,
  ADMIN_REGISTER_REQUEST,
} from "../redux/ActionTypes";

export const adminLoginRequest = (data) => ({
  type: ADMIN_LOGIN_REQUEST,
  payload: data,
});

export const adminRegisterRequest = (data) => ({
  type: ADMIN_REGISTER_REQUEST,
  payload: data,
});

export const adminLogout = () => ({
  type: ADMIN_LOGOUT,
});