import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { publicSignRequest, readPublicSign, signsApi } from "../api";
import type { SignList, SignListItem } from "../api/Api";
import { getMockSigns } from "../modules/mockSigns";
import type { SignFilters } from "../modules/types";
import { logoutSucceeded } from "./authSlice";
import { createSignThunk, signThunkOptions } from "./createSignThunk";

export const loadSigns = createSignThunk(
  "signs/loadSigns",
  async (filters: SignFilters, { getState, signal }) => {
    const isAuthenticated = Boolean(getState().auth.user);
    const params = publicSignRequest(isAuthenticated, signal);
    const load = async (
      getSigns: (query: SignFilters) => Promise<SignList>,
    ) => {
      const list = getSigns(filters);
      const unfilteredRange =
        filters.min === undefined && filters.max === undefined;
      const [{ signs }, { signs: searchResults }] = await Promise.all([
        list,
        unfilteredRange ? list : getSigns({ search: filters.search }),
      ]);
      const sliderMax = searchResults.reduce(
        (max, sign) => Math.max(max, sign.dehydratingCoefficient ?? 0),
        0,
      );
      return { signs, sliderMax };
    };

    return readPublicSign(
      isAuthenticated,
      () =>
        load(
          async (query) =>
            (await signsApi.signsControllerGetSigns(query, params)).data,
        ),
      () => load(getMockSigns),
    );
  },
  signThunkOptions,
);

export const deleteSign = createSignThunk(
  "signs/deleteSign",
  async (id: number, { signal }) => {
    await signsApi.signsControllerRemove(id, { signal });
    return id;
  },
  signThunkOptions,
);

interface SignsState {
  appliedFilters: SignFilters;
  search: string;
  min: number;
  max: number;
  sliderMax: number;
  signs: SignListItem[];
  requestId: string | null;
  deleting: boolean;
  error: string | null;
}

const initialState: SignsState = {
  appliedFilters: {},
  search: "",
  min: 0,
  max: 0,
  sliderMax: 0,
  signs: [],
  requestId: null,
  deleting: false,
  error: null,
};

const signsSlice = createSlice({
  name: "signs",
  initialState,
  reducers: {
    setSearch(state, action: PayloadAction<string>) {
      state.search = action.payload;
    },
    setRange(state, action: PayloadAction<{ min: number; max: number }>) {
      state.min = action.payload.min;
      state.max = action.payload.max;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(logoutSucceeded, () => initialState)
      .addCase(loadSigns.pending, (state, { meta }) => {
        state.requestId = meta.requestId;
        state.error = null;
        state.appliedFilters = meta.arg;
        state.search = meta.arg.search ?? "";
      })
      .addCase(loadSigns.fulfilled, (state, { meta, payload }) => {
        if (state.requestId !== meta.requestId) return;
        const { sliderMax, signs } = payload;
        const from = Math.min(meta.arg.min ?? 0, sliderMax);
        const to = Math.min(meta.arg.max ?? sliderMax, sliderMax);
        state.min = Math.min(from, to);
        state.max = Math.max(from, to);
        state.sliderMax = sliderMax;
        state.signs = signs;
        state.requestId = null;
      })
      .addCase(loadSigns.rejected, (state, { meta, error }) => {
        if (state.requestId !== meta.requestId) return;
        state.requestId = null;
        if (meta.aborted) return;
        state.signs = [];
        state.error = error.message ?? "Не удалось загрузить услуги";
      })
      .addCase(deleteSign.pending, (state) => {
        state.deleting = true;
        state.error = null;
      })
      .addCase(deleteSign.fulfilled, (state, { payload }) => {
        state.deleting = false;
        state.signs = state.signs.filter((sign) => sign.id !== payload);
      })
      .addCase(deleteSign.rejected, (state, { error }) => {
        state.deleting = false;
        state.error = error.message ?? "Не удалось удалить услугу";
      });
  },
});

export const { setSearch, setRange } = signsSlice.actions;
export const signsReducer = signsSlice.reducer;
