import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface User {
  id: number;
  login: string;
  name: string;
}

interface AuthState {
  user: User | null;
  pending: boolean;
  error: string | null;
}

const initialState: AuthState = { user: null, pending: false, error: null };

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    authStarted(state) {
      state.pending = true;
      state.error = null;
    },
    loginSucceeded(_state, action: PayloadAction<User>): AuthState {
      return { user: action.payload, pending: false, error: null };
    },
    logoutSucceeded: () => initialState,
    authFailed(state, action: PayloadAction<string>) {
      state.pending = false;
      state.error = action.payload;
    },
    clearAuthError(state) {
      state.error = null;
    },
  },
});

export const {
  authStarted,
  loginSucceeded,
  logoutSucceeded,
  authFailed,
  clearAuthError,
} = authSlice.actions;

export const authReducer = authSlice.reducer;
