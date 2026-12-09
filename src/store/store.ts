import { configureStore } from "@reduxjs/toolkit";
import { authReducer } from "./authSlice";
import { draftReducer } from "./draftSlice";
import { feedReducer } from "./feedSlice";
import { signsReducer } from "./signsSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    signs: signsReducer,
    feed: feedReducer,
    draft: draftReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
