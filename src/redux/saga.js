import { takeLatest, put, call, all } from "redux-saga/effects";

import axios from "axios";

import {
  ADMIN_LOGIN_REQUEST,
  ADMIN_LOGIN_SUCCESS,
  ADMIN_LOGIN_FAILURE,
  ADMIN_REGISTER_REQUEST,
  ADMIN_REGISTER_SUCCESS,
  ADMIN_REGISTER_FAILURE,
} from "./ActionTypes";

const API = "http://localhost:5000/auth";

function* loginSaga(action) {
  try {
    const response = yield call(
      axios.post,
      `${API}/login`,
      action.payload
    );

    yield put({
      type: ADMIN_LOGIN_SUCCESS,
      payload: response.data,
    });
  } catch (error) {
    yield put({
      type: ADMIN_LOGIN_FAILURE,
      payload:
        error.response?.data?.message ||
        "Login Failed",
    });
  }
}

function* registerSaga(action) {
  try {
    yield call(
      axios.post,
      `${API}/register`,
      action.payload
    );

    yield put({
      type: ADMIN_REGISTER_SUCCESS,
    });
  } catch (error) {
    yield put({
      type: ADMIN_REGISTER_FAILURE,
      payload:
        error.response?.data?.message ||
        "Registration Failed",
    });
  }
}

function* watchAuth() {
  yield takeLatest(
    ADMIN_LOGIN_REQUEST,
    loginSaga
  );

  yield takeLatest(
    ADMIN_REGISTER_REQUEST,
    registerSaga
  );
}

export default function* rootSaga() {
  yield all([watchAuth()]);
}