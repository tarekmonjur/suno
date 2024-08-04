'use client';

import { createApi } from '@reduxjs/toolkit/query/react';
import { axiosBaseQuery } from '@/store/client/apiBaseQuery';
import { IApiResponse } from '@/shared/types';
import { toast } from 'react-toastify';

export const SongSlice = createApi({
  reducerPath: 'songSlice',
  baseQuery: axiosBaseQuery({
    baseUrl: '',
  }),
  tagTypes: ['Songs', 'Song'],
  endpoints(build) {
    return {
      generateLyrics: build.mutation({
        query: (payload) => {
          return {
            url: `/songs/lyrics`,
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
    };
  },
});

export const { useGenerateLyricsMutation } = SongSlice;
