'use client';

import { createApi } from '@reduxjs/toolkit/query/react';
import { axiosBaseQuery } from '@/store/client/apiBaseQuery';
import { IApiResponse } from '@/shared/types';
import { toast } from 'react-toastify';

export const PlaylistSlice = createApi({
  reducerPath: 'playlistSlice',
  baseQuery: axiosBaseQuery({
    baseUrl: '',
  }),
  tagTypes: ['Playlist'],
  endpoints(build) {
    return {
      createPlaylist: build.mutation({
        query: (payload) => {
          return {
            url: `/playlists`,
            method: 'post',
            headers: {
              accept: 'application/json',
              'Content-Type': 'application/json',
            },
            data: payload,
          };
        },
        transformResponse: async (response: IApiResponse, _meta, _arg) => {
          toast.success(response?.message as string);
          return response;
        },
        transformErrorResponse: (response: IApiResponse, _meta, _arg) => {
          toast.error(response?.message as string);
          return response;
        },
      }),

      getPlaylists: build.mutation({
        query: (payload) => {
          return {
            url: `/playlists`,
            method: 'get',
            headers: {
              accept: 'application/json',
              'Content-Type': 'application/json',
            },
            data: payload,
          };
        },
        transformResponse: async (response: IApiResponse, _meta, _arg) => {
          toast.success(response?.message as string);
          return response;
        },
        transformErrorResponse: (response: IApiResponse, _meta, _arg) => {
          toast.error(response?.message as string);
          return response;
        },
      }),
    };
  },
});

export const { useCreatePlaylistMutation, useGetPlaylistsMutation } =
  PlaylistSlice;
