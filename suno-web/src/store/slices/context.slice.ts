import { createSelector, createSlice } from '@reduxjs/toolkit';
import { TAppState } from '@/store';
import { IUnsafeObject } from '@/shared/types';
import { REHYDRATE } from 'redux-persist';

const ContextSliceName = 'contextSlice';
export const CREATE_SONG_TYPE = 'creteSong';
export const SONG_TYPE = 'songs';

const initialState: IUnsafeObject<any> = {
  isLoading: {},
  errors: null,
  creteSong: {
    custom: true,
  },
  songs: [],
  playlists: [],
};

export const ContextSlice = createSlice({
  name: ContextSliceName,
  initialState,
  reducers: {
    resetContextState(state, _action) {
      state.isLoading = initialState.isLoading;
      state.errors = initialState.errors;
    },
    contextData(state, action) {
      state[action.payload.type] = action?.payload?.payload;
    },
    contextSongs(state, action) {
      const payload = action?.payload?.filter((s: any) => s?.is_source) ?? [];
      const songs = [...state.songs, ...payload];
      state.songs = [
        ...(new Map(songs.map((item: any) => [item['id'], item])).values() ??
          []),
      ];
    },
    contextPlaylists(state, action) {
      const payload = action?.payload?.filter((s: any) => s?.is_source) ?? [];
      const playlists = [...state.playlists, ...payload];
      state.playlists = [
        ...(new Map(
          playlists.map((item: any) => [item['id'], item]),
        ).values() ?? []),
      ];
    },
  },
  extraReducers: (builder) => {
    builder.addCase(REHYDRATE, (_state, _action) => {});
  },
});

const contextState = (state: TAppState) => state.contextSlice;
export const contextSelector = createSelector(
  contextState,
  (context) => context,
);

export const contextReducer = ContextSlice.reducer;
export const {
  resetContextState,
  contextData,
  contextSongs,
  contextPlaylists,
} = ContextSlice.actions;
