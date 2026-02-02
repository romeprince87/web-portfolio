import { configureStore } from "@reduxjs/toolkit";
import contactUsReducer from "../reducers/contactReducer";

export const store = configureStore({
  reducer: {
    contact: contactUsReducer,
  },
});
