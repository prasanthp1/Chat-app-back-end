import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./user/index.js";
import allUsersReducer from "./allUser/index.js";
export const store = configureStore({
  reducer: {
    user: userReducer,
    allUsers: allUsersReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false, // disable check
    }),
});
