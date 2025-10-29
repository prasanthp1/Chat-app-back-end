import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: {
    _id: "",
    name: "",
    email: "",
    profile_pic: "",
    token: "",
  },
};

export const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUser: (state, action) => {
      state.user._id = action.payload._id;
      state.user.name = action.payload.name;
      state.user.email = action.payload.email;
      state.user.profile_pic = action.payload.profile_pic;
    },
    setToken: (state, action) => {
      state.user.token = action.payload.accessToken;
    },
    setLogout: (state) => {
      state.user._id = "";
      state.user.name = "";
      state.user.email = "";
      state.user.profile_pic = "";
    },
  },
});

export const { setUser, setToken, setLogout } = userSlice.actions;

export default userSlice.reducer;
