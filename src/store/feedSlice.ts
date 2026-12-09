import { createSlice, isAnyOf } from "@reduxjs/toolkit";
import { isAxiosError } from "axios";
import { publicSignRequest, readPublicSign, signsApi } from "../api";
import type { SignFeedItem } from "../api/Api";
import { getMockFeedCard } from "../modules/mockSigns";
import { logoutSucceeded } from "./authSlice";
import { createSignThunk, signThunkOptions } from "./createSignThunk";

export const loadFeedSign = createSignThunk(
  "feed/loadFeedSign",
  async (
    { id, next }: { id?: number; next?: boolean },
    { getState, signal },
  ) => {
    const isAuthenticated = Boolean(getState().auth.user);
    const params = publicSignRequest(isAuthenticated, signal);
    return readPublicSign(
      isAuthenticated,
      async () => {
        try {
          const response =
            id === undefined
              ? await signsApi.signsControllerGetFirstFeedCard(
                  undefined,
                  params,
                )
              : await signsApi.signsControllerGetFeedCard(id, { next }, params);
          return response.data;
        } catch (error) {
          if (isAxiosError(error) && error.response?.status === 404)
            return null;
          throw error;
        }
      },
      () => getMockFeedCard(id, next),
    );
  },
  signThunkOptions,
);

export const setSignLike = createSignThunk(
  "feed/setSignLike",
  async ({ id, like }: { id: number; like: 0 | 1 }, { signal }) => {
    const { data } = await signsApi.signsControllerSetLike(
      id,
      { like },
      { signal },
    );
    return data;
  },
  signThunkOptions,
);

interface FeedState {
  sign: SignFeedItem | null;
  requestId: string | null;
  error: string | null;
}

const initialState: FeedState = { sign: null, requestId: null, error: null };

const feedSlice = createSlice({
  name: "feed",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(logoutSucceeded, () => initialState)
      .addCase(loadFeedSign.pending, (state, { meta }) => {
        if (!meta.arg.next) state.sign = null;
      })
      .addCase(loadFeedSign.fulfilled, (state, { meta, payload }) => {
        if (state.requestId !== meta.requestId) return;
        state.sign = payload;
        state.requestId = null;
      })
      .addCase(setSignLike.fulfilled, (state, { meta, payload }) => {
        if (state.requestId !== meta.requestId) return;
        if (state.sign?.id === meta.arg.id)
          state.sign.isLiked = payload.isLiked;
        state.requestId = null;
      })
      .addMatcher(
        isAnyOf(loadFeedSign.pending, setSignLike.pending),
        (state, { meta }) => {
          state.requestId = meta.requestId;
          state.error = null;
        },
      )
      .addMatcher(
        isAnyOf(loadFeedSign.rejected, setSignLike.rejected),
        (state, { meta, error }) => {
          if (state.requestId !== meta.requestId) return;
          state.requestId = null;
          if (!meta.aborted)
            state.error = error.message ?? "Не удалось выполнить запрос";
        },
      );
  },
});

export const feedReducer = feedSlice.reducer;
