import { createAsyncThunk } from "@reduxjs/toolkit";
import { apiErrorMessage } from "../api";
import type { RootState } from "./store";

export const createSignThunk = createAsyncThunk.withTypes<{
  state: RootState;
}>();

export const signThunkOptions = {
  serializeError: (error: unknown) => ({ message: apiErrorMessage(error) }),
};
