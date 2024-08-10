'use client';

import { createApi } from '@reduxjs/toolkit/query/react';
import { axiosBaseQuery } from '@/store/client/apiBaseQuery';
import { IApiResponse, IUnsafeObject } from '@/shared/types';
import { toast } from 'react-toastify';

// Function to get a specific cookie value by name
const getCookie = (name: string) => {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts?.pop()?.split(';').shift();
  return null;
};

export const PlaylistSlice = createApi({
  reducerPath: 'playlistSlice',
  baseQuery: axiosBaseQuery({
    baseUrl: '',
  }),
  tagTypes: ['Playlist'],
  endpoints(build) {
    return {
      // #region Create Playlist Mutation
      createPlaylist: build.mutation({
        query: (payload) => {
          const authToken = getCookie('authToken');
          return {
            url: '/playlist',
            method: 'POST',
            data: payload,
            headers: {
              accept: 'application/json',
              'Content-Type': 'application/json',
              Authorization: `Bearer ${authToken}`,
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
      }),
      // #region Get Playlists Query
      getPlaylists: build.query<IUnsafeObject<any>, void>({
        query: () => {
          const authToken = getCookie('authToken');
          return {
            url: '/playlist/me',
            method: 'GET',
            extraConfig: {
              responseType: 'json',
            },
            headers: {
              accept: 'application/json',
              'Content-Type': 'application/json',
              Authorization: `Bearer ${authToken}`,
            },
          };
        },
        transformResponse: async (response: IApiResponse, _meta, _arg) => {
          const responseData = response?.data as IApiResponse;
          console.log('FETCH PLAYLISTS -- ', responseData);
          return responseData;
        },
        transformErrorResponse: (response: IApiResponse, _meta, _arg) => {
          return response;
        },
      }),
      // #region Details Playlist Mutation
      getPlaylistDetails: build.mutation({
        query: (payload) => {
          const authToken = getCookie('authToken');
          return {
            url: `/playlist/${payload}`,
            method: 'GET',
            headers: {
              accept: 'application/json',
              'Content-Type': 'application/json',
            },
            Authorization: `Bearer ${authToken}`,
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
      // #region Update Playlist Mutation
      updatePlaylist: build.mutation({
        query: (payload) => {
          const authToken = getCookie('authToken');
          return {
            url: `/playlist?playlist_id=${payload?.playlistId}`,
            method: 'PUT',
            headers: {
              accept: 'application/json',
              'Content-Type': 'application/json',
            },
            Authorization: `Bearer ${authToken}`,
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
      }),
       // #region Update Playlist Mutation
       addSongToPlaylist: build.mutation({
        query: (payload) => {
          const authToken = getCookie('authToken');
          return {
            url: `/playlist/add-song/${payload?.playlistId}`,
            method: 'POST',
            headers: {
              accept: 'application/json',
              'Content-Type': 'application/json',
            },
            Authorization: `Bearer ${authToken}`,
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
    };
  },
});

export const {
  useCreatePlaylistMutation,
  useGetPlaylistsQuery,
  useGetPlaylistDetailsMutation,
  useUpdatePlaylistMutation,
  useAddSongToPlaylistMutation,
} = PlaylistSlice;
