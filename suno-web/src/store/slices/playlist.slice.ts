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
            url: '/playlist',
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
      // #region Get Playlists Query
      getUserPlaylists: build.query<IPlaylist[], object>({
        query: (query: any) => {
          return {
            url: '/playlist/me',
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
            url: `/playlist/${playlistId}`,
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
            });
          }
          return response?.data;
        },
        providesTags: ['Playlist'],
      }),
      // #region Update Playlist Form Mutation
      updatePlaylistForm: build.mutation({
        query: (payload) => {
          return {
            url: `/playlist/${payload?.playlistId}`,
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
        invalidatesTags: ['Playlist'],
      }),
      // #region Update Playlist Mutation
      updatePlaylist: build.mutation({
        query: (payload) => {
          return {
            url: `/playlist/${payload?.playlistId}`,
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
        invalidatesTags: ['Playlist'],
      }),
      // #region Add Song to Playlist
      addSongToPlaylist: build.mutation({
        query: (payload) => {
          return {
            url: `/playlist/${payload?.playlistId}/add-song`,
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
        invalidatesTags: ['Playlist'],
      }),
      getPlaylists: build.query<IApiResponse<IPlaylistData[]>, IUnsafeObject>({
        query: (query) => {
          return {
            url: '/playlist',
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
} = PlaylistSlice;
