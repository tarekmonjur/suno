'use client';

import { createApi } from '@reduxjs/toolkit/query/react';
import { axiosBaseQuery } from '@/store/client/apiBaseQuery';
import { IApiResponse, IUnsafeObject } from '@/shared/types';
import {
  ToastMessage,
  ToastSuccessMessage,
  ToastErrorMessage,
} from '@/components/wrapper';
import { toast } from 'react-toastify';

const LyricsToastID = 'generate-lyrics-' + Date.now();
const SongToastID = 'generate-lyrics-' + Date.now();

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
          ToastMessage({
            title: 'Generating Lyrics....',
            options: { type: 'info', isLoading: true, toastId: LyricsToastID },
          });
          return {
            url: `/lyrics`,
            method: 'post',
            headers: {
              accept: 'application/json',
              'Content-Type': 'application/json',
            },
            data: payload,
          };
        },
        transformResponse: async (response: IApiResponse, _meta, _arg) => {
          ToastSuccessMessage({
            title: response?.message,
          });
          return response;
        },
        transformErrorResponse: (
          response: IApiResponse<IUnsafeObject>,
          _meta,
          _arg,
        ) => {
          ToastErrorMessage({
            title: response?.message,
            message: response.data?.prompt as string,
          });
          toast.dismiss(LyricsToastID);
          return response;
        },
      }),
      getLyrics: build.mutation({
        query: (id) => {
          return {
            url: `/lyrics/${id}`,
            method: 'get',
            headers: {
              accept: 'application/json',
              'Content-Type': 'application/json',
            },
          };
        },
        transformResponse: async (response: IApiResponse, _meta, _arg) => {
          ToastSuccessMessage({
            title: response?.message,
          });
          toast.update(LyricsToastID, {
            type: 'success',
            render: 'Generate Done',
            autoClose: 5000,
            isLoading: false,
          });
          return response;
        },
        transformErrorResponse: (
          response: IApiResponse<IUnsafeObject>,
          _meta,
          _arg,
        ) => {
          ToastErrorMessage({
            title: response?.message,
            message: response.data?.prompt as string,
          });
          toast.dismiss(LyricsToastID);
          return response;
        },
      }),
      generateSong: build.mutation({
        query: (payload) => {
          ToastMessage({
            title: 'Generating Song....',
            options: { type: 'info', isLoading: true, toastId: SongToastID },
          });
          return {
            url: `/songs`,
            method: 'post',
            headers: {
              accept: 'application/json',
              'Content-Type': 'application/json',
            },
            data: payload,
          };
        },
        transformResponse: async (response: IApiResponse, _meta, _arg) => {
          ToastSuccessMessage({
            title: response?.message,
          });
          return response;
        },
        transformErrorResponse: (
          response: IApiResponse<IUnsafeObject>,
          _meta,
          _arg,
        ) => {
          ToastErrorMessage({
            title: response?.message,
            message: response.data?.prompt as string,
          });
          toast.dismiss(SongToastID);
          return response;
        },
      }),
    };
  },
});

export const {
  useGenerateLyricsMutation,
  useGetLyricsMutation,
  useGenerateSongMutation,
} = SongSlice;
