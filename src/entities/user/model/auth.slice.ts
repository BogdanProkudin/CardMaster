// src/shared/store/auth.slice.ts
import { createSlice } from "@reduxjs/toolkit";

import { User } from "@/entities/user/model/types";

export type AuthState = {
  user: User | null;
};

const initialState: AuthState = {
  user: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser(state, action) {
      state.user = action.payload;
    },
  },
});

export const { setUser } = authSlice.actions;
export const authReduce = authSlice.reducer;

export const selectAuth = (s: { auth: AuthState }) => s.auth;
