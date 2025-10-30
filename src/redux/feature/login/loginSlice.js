import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  user: {},
  isLoggedIn: false,
};

const loginSlice = createSlice({
  name: 'login',
  initialState,
  reducers: {
    userLogin(state, action) {
      state.user =  action.payload;
      state.isLoggedIn = true;
    },
    userLogout(state) {
      state.user = {};
      state.isLoggedIn = false;
    },
  },
});

export const { userLogin, userLogout } = loginSlice.actions;
export default loginSlice.reducer;
