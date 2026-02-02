import axios from "axios";

import {
  CONTACT_REGISTER_REQUEST,
  CONTACT_REGISTER_SUCCESS,
  CONTACT_REGISTER_FAIL,
} from "../reducers/contactReducer.js";

export const contactUs = (userData) => async (dispatch) => {
  try {
    dispatch(CONTACT_REGISTER_REQUEST());
    // const config = { headers: { "Content-Type": "application/json" } };
    const { data } = await axios.post(`/api/v1/contact`, userData);
    dispatch(CONTACT_REGISTER_SUCCESS(data));
  } catch (error) {
    dispatch(CONTACT_REGISTER_FAIL(error.response.data.message));
  }
};
