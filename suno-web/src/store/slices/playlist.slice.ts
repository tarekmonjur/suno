'use client';

import { createApi } from '@reduxjs/toolkit/query/react';
import { axiosBaseQuery } from '@/store/client/apiBaseQuery';
import {
  IApiResponse,
  IPlaylist,
  IPlaylistData,
  IUnsafeObject,
} from '@/shared/types';
import { ToastSuccessMessage, ToastErrorMessage } from '@/components/wrapper';

export const PlaylistSlice = createApi({
  reducerPath: 'playlistSlice',
  baseQuery: axiosBaseQuery({
    baseUrl: '',
  }),
  tagTypes: ['Playlist', 'UserPlaylist', 'Playlists'],
  endpoints(build) {
    return {
      // #region Create Playlist Mutation
      createPlaylist: build.mutation<IApiResponse, void>({
        query: () => {
          return {
            url: '/playlists',
            method: 'POST',
            headers: {
              accept: 'application/json',
              'Content-Type': 'application/json',
            },
          };
        },
        transformResponse: async (response: IApiResponse) => {
          if (response?.success) {
            ToastSuccessMessage({
              title: 'Playlist Success',
              message: response?.message as string,
            });
          }
          return response;
        },
        transformErrorResponse: (response: IApiResponse, _meta, _arg) => {
          if (!response?.success) {
            ToastErrorMessage({
              title: 'Playlist Error',
              message: response?.message as string,
            });
          }
          return response;
        },
        invalidatesTags: ['UserPlaylist'],
      }),
      // #region Get User Playlists Query
      getUserPlaylists: build.query<IPlaylist[], IUnsafeObject>({
        query: (query: any) => {
          return {
            url: '/playlists/me',
            method: 'GET',
            extraConfig: {
              responseType: 'json',
            },
            headers: {
              accept: 'application/json',
              'Content-Type': 'application/json',
            },
            params: query,
          };
        },
        transformResponse: async (response: IApiResponse, _meta, _arg) => {
          const responseData = response?.data as IPlaylist[];
          return responseData;
        },
        transformErrorResponse: (response: IApiResponse, _meta, _arg) => {
          return response;
        },
        forceRefetch({ currentArg, previousArg }) {
          return currentArg !== previousArg;
        },
        providesTags: ['UserPlaylist'],
      }),
      // #region Details Playlist Mutation
      getPlaylistDetails: build.query<IPlaylistData, string>({
        query: (playlistId) => {
          return {
            url: `/playlists/${playlistId}`,
            method: 'GET',
            headers: {
              accept: 'application/json',
              'Content-Type': 'application/json',
            },
          };
        },
        transformResponse: async (response: IApiResponse<IPlaylistData>) => {
          return response?.data;
        },
        transformErrorResponse: (response: IApiResponse, _meta, _arg) => {
          if (!response?.success) {
            ToastErrorMessage({
              title: 'Playlist Error',
              message: response?.message as string,
              redirect: response?.statusCode == 404 ? '/playlists' : null,
            });
          }
          return response?.data;
        },
        forceRefetch() {
          return true;
        },
        providesTags: ['Playlists'],
      }),
      // #region Update Playlist Form Mutation
      updatePlaylistForm: build.mutation({
        query: (payload) => {
          return {
            url: `/playlists/${payload?.playlistId}`,
            method: 'PUT',
            headers: {
              accept: 'application/json',
              'Content-Type': 'multipart/form-data',
            },
            data: payload?.data,
          };
        },
        transformResponse: async (response: IApiResponse) => {
          if (response?.success) {
            ToastSuccessMessage({
              title: 'Playlist Success',
              message: response?.message as string,
            });
          }
          return response?.data;
        },
        transformErrorResponse: (response: IApiResponse, _meta, _arg) => {
          if (!response?.success) {
            ToastErrorMessage({
              title: 'Playlist Error',
              message: response?.message as string,
            });
          }
          return response?.data;
        },
        invalidatesTags: ['Playlists'],
      }),
      // #region Update Playlist Mutation
      updatePlaylist: build.mutation({
        query: (payload) => {
          return {
            url: `/playlists/${payload?.playlistId}`,
            method: 'PATCH',
            headers: {
              accept: 'application/json',
              'Content-Type': 'application/json',
            },
            data: payload?.data,
          };
        },
        transformResponse: async (response: IApiResponse) => {
          if (response?.success) {
            ToastSuccessMessage({
              title: 'Playlist Success',
              message: response?.message as string,
            });
          }
          return response?.data;
        },
        transformErrorResponse: (response: IApiResponse, _meta, _arg) => {
          if (!response?.success) {
            ToastErrorMessage({
              title: 'Playlist Error',
              message: response?.message as string,
            });
          }
          return response?.data;
        },
        invalidatesTags: ['Playlists'],
      }),
      // #region Remove Song to Playlist
      removeSongFromPlaylist: build.mutation({
        query: (payload) => {
          return {
            url: `/playlists/${payload?.playlistId}/remove-song`,
            method: 'DELETE',
            headers: {
              accept: 'application/json',
              'Content-Type': 'application/json',
            },
            data: { songId: payload?.songId },
          };
        },
        transformResponse: async (response: IApiResponse) => {
          if (response?.success) {
            ToastSuccessMessage({
              title: 'Removed From Playlist',
              message: response?.message as string,
            });
          }
          return response?.data;
        },
        transformErrorResponse: (response: IApiResponse, _meta, _arg) => {
          if (!response?.success) {
            ToastErrorMessage({
              title: 'Playlist Error',
              message: response?.message as string,
            });
          }
          return response?.data;
        },
        invalidatesTags: ['Playlists'],
      }),
      // #region Add Song to Playlist
      addSongToPlaylist: build.mutation({
        query: (payload) => {
          return {
            url: `/playlists/${payload?.playlistId}/add-song`,
            method: 'POST',
            headers: {
              accept: 'application/json',
              'Content-Type': 'application/json',
            },
            data: { songId: payload?.songId },
          };
        },
        transformResponse: async (response: IApiResponse) => {
          if (response?.success) {
            ToastSuccessMessage({
              title: 'Playlist Success',
              message: response?.message as string,
            });
          }
          return response?.data;
        },
        transformErrorResponse: (response: IApiResponse, _meta, _arg) => {
          if (!response?.success) {
            ToastErrorMessage({
              title: 'Playlist Error',
              message: response?.message as string,
            });
          }
          return response?.data;
        },
        invalidatesTags: ['Playlists'],
      }),
      // region Get Playlists Query
      getPlaylists: build.query<IApiResponse<IPlaylistData[]>, IUnsafeObject>({
        query: (query) => {
          return {
            url: '/playlists',
            method: 'GET',
            extraConfig: {
              responseType: 'json',
            },
            headers: {
              accept: 'application/json',
              'Content-Type': 'application/json',
            },
            params: query,
          };
        },
        transformResponse: async (response: IApiResponse, _meta, _arg) => {
          return response as IApiResponse<IPlaylistData[]>;
        },
        transformErrorResponse: (response: IApiResponse, _meta, _arg) => {
          if (!response?.success) {
            ToastErrorMessage({
              title: 'Playlist Error',
              message: response?.message as string,
            });
          }
          return response;
        },
        forceRefetch({ currentArg, previousArg }) {
          return currentArg !== previousArg;
        },
        providesTags: ['Playlists'],
      }),
    };
  },
});

export const {
  useCreatePlaylistMutation,
  useGetUserPlaylistsQuery,
  useGetPlaylistsQuery,
  useGetPlaylistDetailsQuery,
  useUpdatePlaylistMutation,
  useUpdatePlaylistFormMutation,
  useAddSongToPlaylistMutation,
  useRemoveSongFromPlaylistMutation,
} = PlaylistSlice;
