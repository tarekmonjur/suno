// 'use client';
// import { createAsyncThunk, createSlice, createSelector } from '@reduxjs/toolkit';
// import { TAppState } from '@/store';
// import { getPlaylists, createPlaylist } from '@/services/playlistService';

// interface PlaylistState {
//   isLoading: boolean;
//   error: string | null;
//   playlists: any[];
// }

// const initialState: PlaylistState = {
//   isLoading: false,
//   error: null,
//   playlists: [],
// };

// // Asynchronous thunk to fetch playlists
// export const fetchPlaylists = createAsyncThunk(
//   'playlists/fetchPlaylists',
//   async (userId: string, { rejectWithValue }) => {
//     try {
//       const playlists = await getPlaylists(userId);
//       return playlists;
//     } catch (error) {
//       return rejectWithValue(error.message);
//     }
//   }
// );

// // Asynchronous thunk to create a new playlist
// export const addPlaylist = createAsyncThunk(
//   'playlists/addPlaylist',
//   async (playlistData: any, { rejectWithValue }) => {
//     try {
//       const newPlaylist = await createPlaylist(playlistData);
//       return newPlaylist;
//     } catch (error) {
//       return rejectWithValue(error.message);
//     }
//   }
// );

// export const PlaylistSlice = createSlice({
//   name: 'playlistSlice',
//   initialState,
//   reducers: {
//     resetContextState(state) {
//       state.isLoading = false;
//       state.error = null;
//       state.playlists = [];
//     },
//   },
//   extraReducers: (builder) => {
//     builder
//       // Fetch Playlists
//       .addCase(fetchPlaylists.pending, (state) => {
//         state.isLoading = true;
//         state.error = null;
//       })
//       .addCase(fetchPlaylists.fulfilled, (state, action) => {
//         state.isLoading = false;
//         state.playlists = action.payload;
//       })
//       .addCase(fetchPlaylists.rejected, (state, action) => {
//         state.isLoading = false;
//         state.error = action.payload as string;
//       })
//       // Add Playlist
//       .addCase(addPlaylist.pending, (state) => {
//         state.isLoading = true;
//         state.error = null;
//       })
//       .addCase(addPlaylist.fulfilled, (state, action) => {
//         state.isLoading = false;
//         state.playlists.push(action.payload);
//       })
//       .addCase(addPlaylist.rejected, (state, action) => {
//         state.isLoading = false;
//         state.error = action.payload as string;
//       });
//   },
// });

// const playlistState = (state: TAppState) => state.playlistSlice;
// export const playlistSelector = createSelector(playlistState, (playlist) => playlist);

// export const playlistReducer = PlaylistSlice.reducer;
// export const { resetContextState } = PlaylistSlice.actions;
