'use client';

import { createApi } from '@reduxjs/toolkit/query/react';
import { axiosBaseQuery } from '@/store/client/apiBaseQuery';
import {
  IApiResponse,
  IPlaylist,
  IPlaylistData,
  IUnsafeObject,
} from '@/shared/types';
import { toast } from 'react-toastify';

export const PlaylistSlice = createApi({
  reducerPath: 'playlistSlice',
  baseQuery: axiosBaseQuery({
    baseUrl: '',
  }),
  tagTypes: ['Playlist', 'Playlists'],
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
            toast.success(response?.message as string);
          }
          return response;
        },
        transformErrorResponse: (response: IApiResponse, _meta, _arg) => {
          if (!response?.success) {
            toast.error(response?.message as string);
          }
          return response;
        },
        invalidatesTags: ['Playlist'],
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
        providesTags: ['Playlist'],
      }),
      // #region Details Playlist Mutation
      getPlaylistDetails: build.mutation({
        query: (payload) => {
          return {
            url: `/playlist/${payload}`,
            method: 'GET',
            headers: {
              accept: 'application/json',
              'Content-Type': 'application/json',
            },
          };
        },
        transformResponse: async (response: IApiResponse) => {
          return response?.data;
        },
        transformErrorResponse: (response: IApiResponse, _meta, _arg) => {
          if (!response?.success) {
            toast.error(response?.message as string);
          }
          return response?.data;
        },
      }),
      // #region Update Playlist Form Mutation
      updatePlaylistForm: build.mutation({
        query: (payload) => {
          return {
            url: `/playlist?playlist_id=${payload?.playlistId}`,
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
            toast.success(response?.message as string);
          }
          return response?.data;
        },
        transformErrorResponse: (response: IApiResponse, _meta, _arg) => {
          if (!response?.success) {
            toast.error(response?.message as string);
          }
          return response?.data;
        },
        invalidatesTags: ['Playlist'],
      }),
      // #region Update Playlist Mutation
      updatePlaylist: build.mutation({
        query: (payload) => {
          return {
            url: `/playlist?playlist_id=${payload?.playlistId}`,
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
            toast.success(response?.message as string);
          }
          return response?.data;
        },
        transformErrorResponse: (response: IApiResponse, _meta, _arg) => {
          if (!response?.success) {
            toast.error(response?.message as string);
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
            toast.success(response?.message as string);
          }
          return response?.data;
        },
        transformErrorResponse: (response: IApiResponse, _meta, _arg) => {
          if (!response?.success) {
            toast.error(response?.message as string);
          }
          return response?.data;
        },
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
  useGetPlaylistDetailsMutation,
  useUpdatePlaylistMutation,
  useUpdatePlaylistFormMutation,
  useAddSongToPlaylistMutation,
} = PlaylistSlice;
