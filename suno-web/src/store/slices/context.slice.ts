import { createSelector, createSlice } from '@reduxjs/toolkit';
import { TAppState } from '@/store';
import { IUnsafeObject } from '@/shared/types';
import { REHYDRATE } from 'redux-persist';

const ContextSliceName = 'contextSlice';
export const CREATE_SONG_TYPE = 'creteSong';

const initialState: IUnsafeObject<any> = {
  isLoading: {},
  errors: null,
  creteSong: {},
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
export const { resetContextState, contextData } = ContextSlice.actions;
