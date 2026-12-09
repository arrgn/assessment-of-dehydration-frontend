import { createSlice, isAnyOf } from "@reduxjs/toolkit";
import { isAxiosError } from "axios";
import { signsApi } from "../api";
import type { PublishSignDto, SignResponse } from "../api/Api";
import { logoutSucceeded } from "./authSlice";
import { createSignThunk, signThunkOptions } from "./createSignThunk";

export const loadSignDraft = createSignThunk(
  "draft/loadSignDraft",
  async (_: void, { signal }) => {
    try {
      return (await signsApi.signsControllerGetDraft({ signal })).data;
    } catch (error) {
      if (isAxiosError(error) && error.response?.status === 404) return null;
      throw error;
    }
  },
  signThunkOptions,
);

export const createSignDraft = createSignThunk(
  "draft/createSignDraft",
  async (data: { title: string; image: File; video: File }, { signal }) =>
    (
      await signsApi.signsControllerCreateDraft(data, {
        signal,
        timeout: 120_000,
      })
    ).data,
  signThunkOptions,
);

export const publishSignDraft = createSignThunk(
  "draft/publishSignDraft",
  async (data: PublishSignDto, { signal }) =>
    (await signsApi.signsControllerPublish(data, { signal })).data,
  signThunkOptions,
);

interface DraftState {
  draft: SignResponse | null;
  loaded: boolean;
  requestId: string | null;
  error: string | null;
}

const initialState: DraftState = {
  draft: null,
  loaded: false,
  requestId: null,
  error: null,
};

const draftSlice = createSlice({
  name: "draft",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(logoutSucceeded, () => initialState)
      .addCase(loadSignDraft.pending, (state) => {
        state.loaded = false;
      })
      .addCase(publishSignDraft.fulfilled, (state, { meta }) => {
        if (state.requestId !== meta.requestId) return;
        state.draft = null;
        state.requestId = null;
      })
      .addMatcher(
        isAnyOf(
          loadSignDraft.pending,
          createSignDraft.pending,
          publishSignDraft.pending,
        ),
        (state, { meta }) => {
          state.requestId = meta.requestId;
          state.error = null;
        },
      )
      .addMatcher(
        isAnyOf(loadSignDraft.fulfilled, createSignDraft.fulfilled),
        (state, { meta, payload }) => {
          if (state.requestId !== meta.requestId) return;
          state.draft = payload;
          state.loaded = true;
          state.requestId = null;
        },
      )
      .addMatcher(
        isAnyOf(
          loadSignDraft.rejected,
          createSignDraft.rejected,
          publishSignDraft.rejected,
        ),
        (state, { meta, error }) => {
          if (state.requestId !== meta.requestId) return;
          state.requestId = null;
          if (!meta.aborted)
            state.error = error.message ?? "Не удалось выполнить запрос";
        },
      );
  },
});

export const draftReducer = draftSlice.reducer;
