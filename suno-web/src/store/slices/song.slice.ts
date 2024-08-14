'use client';

import { createApi } from '@reduxjs/toolkit/query/react';
import { axiosBaseQuery } from '@/store/client/apiBaseQuery';
import {
  IApiResponse,
  ISong,
  ISongsFilter,
  IUnsafeObject,
} from '@/shared/types';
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
      // region Generate Lyrics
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
        transformResponse: async (response: IApiResponse<any>, _meta, _arg) => {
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
      // region Get Lyrics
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
        transformResponse: async (response: IApiResponse<any>, _meta, _arg) => {
          ToastSuccessMessage({
            title: response?.message,
          });
          toast.update(LyricsToastID, {
            type: 'success',
            render: 'Lyrics Generated Done',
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
      // region Generate Song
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
        transformResponse: async (response: IApiResponse<any>, _meta, _arg) => {
          ToastSuccessMessage({
            title: response?.message,
          });
          toast.update(SongToastID, {
            type: 'success',
            render: 'Preparing Song...',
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
        invalidatesTags: ['Songs'],
      }),
      // region Get Generate Songs
      getGenerateSongs: build.mutation({
        query: (song_ids: string) => {
          return {
            url: `/songs/me`,
            method: 'get',
            headers: {
              accept: 'application/json',
              'Content-Type': 'application/json',
            },
            params: { song_ids, sync: true },
          };
        },
        transformResponse: async (
          response: IApiResponse<ISong[]>,
          _meta,
          _arg,
        ) => {
          toast.update(SongToastID, {
            type: 'success',
            render: 'Song Generated Done',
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
          toast.dismiss(SongToastID);
          return response;
        },
        invalidatesTags: ['Songs'],
      }),
      // region Get User Songs
      getUserSongs: build.query<IApiResponse<ISong[]>, ISongsFilter>({
        query: (query) => {
          return {
            url: `/songs/me`,
            method: 'get',
            headers: {
              accept: 'application/json',
              'Content-Type': 'application/json',
            },
            params: query,
          };
        },
        transformResponse: async (
          response: IApiResponse<ISong[]>,
          _meta,
          _arg,
        ) => {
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
          return response;
        },
        forceRefetch({ currentArg, previousArg }) {
          return currentArg !== previousArg;
        },
        providesTags: ['Songs'],
      }),
      // region Get Songs
      getSongs: build.query<IApiResponse<ISong[]>, ISongsFilter>({
        query: (query) => {
          return {
            url: `/songs`,
            method: 'get',
            headers: {
              accept: 'application/json',
              'Content-Type': 'application/json',
            },
            params: query,
          };
        },
        transformResponse: async (
          response: IApiResponse<ISong[]>,
          _meta,
          _arg,
        ) => {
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
          return response;
        },
        forceRefetch({ currentArg, previousArg }) {
          return currentArg !== previousArg;
        },
      }),
    };
  },
});

export const {
  useGenerateLyricsMutation,
  useGetLyricsMutation,
  useGenerateSongMutation,
  useGetGenerateSongsMutation,
  useGetUserSongsQuery,
  useGetSongsQuery,
} = SongSlice;
