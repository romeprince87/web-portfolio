import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: {},
  loading: false,
  success: false,
};

export const contactUsReducer = createSlice({
  name: "contact",
  initialState,
  reducers: {
    CONTACT_REGISTER_REQUEST: (state) => {
      state.loading = true;
      state.success = false;
    },
    CONTACT_REGISTER_SUCCESS: (state, action) => {
      state.loading = false;
      state.user = action.payload;
      state.success = true;
    },
    CONTACT_REGISTER_FAIL: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    CLEAR_ERRORS: (state) => {
      state.error = null;
    },
  },
});

export const {
  CONTACT_REGISTER_REQUEST,
  CONTACT_REGISTER_SUCCESS,
  CONTACT_REGISTER_FAIL,
  CLEAR_ERRORS,
} = contactUsReducer.actions;

export default contactUsReducer.reducer;
