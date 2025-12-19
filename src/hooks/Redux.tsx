import { configureStore, createSlice } from '@reduxjs/toolkit';

const LoginSlice = createSlice({
  name: 'LOGIN',
  initialState: {
    LoggedIn: false,
    name: '',
    token: '',
  },
  reducers: {
    LoginCreds: (state, action) => {
      const { token, name } = action.payload;
      state.token = token;
      state.name = name;
    },

    isLoggedIn: (state, action) => {
      const { LoggedIn } = action.payload;
      state.LoggedIn = LoggedIn;
    },
  },
});

export const { LoginCreds, isLoggedIn } = LoginSlice.actions;

const store = configureStore({
  reducer: {
    Login: LoginSlice.reducer,
  },
});

export default store;
