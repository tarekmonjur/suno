import { createSelector, createSlice } from '@reduxjs/toolkit';
import { TAppState } from '@/store';
import { IPlaylistData, ISong } from '@/shared/types';
import { REHYDRATE } from 'redux-persist';

const TrackSliceName = 'trackSlice';

export interface ITrackState {
  isLoading: boolean;
  errors: any;
  isPlay: boolean;
  currentPlaylist: null | IPlaylistData;
  currentTrack: null | ISong;
  tracks: ISong[];
}

const initialState: ITrackState = {
  isLoading: false,
  errors: null,
  isPlay: false,
  currentPlaylist: null,
  currentTrack: null,
  tracks: [],
};

export const TrackSlice = createSlice({
  name: TrackSliceName,
  initialState,
  reducers: {
    resetTrackState(state, _action) {
      state.isLoading = initialState.isLoading;
      state.errors = initialState.errors;
      state.tracks = initialState.tracks;
      state.currentTrack = initialState.currentTrack;
    },
    addTracks(state, action) {
      state.tracks = action?.payload;
    },
    addCurrentTrack(state, action) {
      state.isPlay = true;
      state.currentTrack = action?.payload;
    },
    playTrack(state, action) {
      state.isPlay = action?.payload;
    },
    loadingTrack(state, action) {
      state.isLoading = action?.payload;
    },
    addCurrentPlaylist(state, action) {
      state.currentPlaylist = action?.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(REHYDRATE, (_state, _action) => {});
  },
});

const trackState = (state: TAppState) => state.trackSlice;
export const trackSelector = createSelector(trackState, (track) => track);
export const tracksSelector = createSelector(
  trackState,
  (track) => track?.tracks,
);
export const currentTrackSelector = createSelector(
  trackState,
  (track) => track?.currentTrack,
);
export const isPlaySelector = createSelector(
  trackState,
  (track) => track?.isPlay,
);
export const currentPlaylistSelector = createSelector(
  trackState,
  (track) => track?.currentPlaylist,
);

export const trackReducer = TrackSlice.reducer;
export const {
  resetTrackState,
  addCurrentTrack,
  addTracks,
  loadingTrack,
  playTrack,
  addCurrentPlaylist,
} = TrackSlice.actions;
