import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  allUsers: [],
  socketInstance: null,
};

export const allUsersSlice = createSlice({
  name: "allUsers",
  initialState,
  reducers: {
    setAllUsers: (state, action) => {
      state.allUsers = action.payload;
    },
    setSocketInstance: (state, action) => {
      state.socketInstance = action.payload;
    },
  },
});

export const { setAllUsers, setSocketInstance } = allUsersSlice.actions;

export default allUsersSlice.reducer;
