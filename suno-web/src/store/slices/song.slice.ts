'use client';

import { createApi } from '@reduxjs/toolkit/query/react';
import { axiosBaseQuery, IBaseQueryApi } from '@/store/client/apiBaseQuery';
import {
  HttpStatus,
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
  tagTypes: ['Songs', 'UserSongs', 'Song', 'Styles', 'Playlist'],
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
            title: payload?.song_id
              ? 'Generating full song...'
              : 'Generating Song...',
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
            render: 'Generated! Preparing Song...',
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
        invalidatesTags: ['UserSongs'],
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
          const error = response?.error as any;
          ToastErrorMessage({
            title: response?.message,
            message: error?.message || error,
          });
          toast.dismiss(SongToastID);
          return response;
        },
        invalidatesTags: ['UserSongs'],
      }),
      // region Upload Song
      uploadSong: build.mutation({
        query: (payload) => {
          ToastMessage({
            title: 'Uploading Song...',
            options: { type: 'info', isLoading: true, toastId: SongToastID },
          });
          const formData = new FormData();
          formData.append('title', payload.title);
          formData.append('file', payload.audio);
          return {
            url: `/songs/upload`,
            method: 'POST',
            headers: {
              accept: 'application/json',
              'Content-Type': 'multipart/form-data',
            },
            data: formData,
          };
        },
        transformResponse: async (
          response: IApiResponse<ISong[]>,
          _meta,
          _arg,
        ) => {
          if (response?.success) {
            toast.update(SongToastID, {
              type: 'success',
              render: 'Song Upload Done',
              autoClose: 5000,
              isLoading: false,
            });
          } else {
            toast.dismiss(SongToastID);
          }
          return response;
        },
        transformErrorResponse: (
          response: IApiResponse<IUnsafeObject>,
          _meta,
          _arg,
        ) => {
          const error = response?.error as any;
          ToastErrorMessage({
            title: response?.message,
            message:
              error?.message ||
              `${response?.data?.title ? response?.data?.title + '<br />' : ''} ${response?.data?.audio ?? ''}`,
          });
          toast.dismiss(SongToastID);
          return response;
        },
        invalidatesTags: ['UserSongs'],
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
          const error = response?.error as any;
          ToastErrorMessage({
            title: response?.message,
            message: error?.message || error,
          });
          return response;
        },
        forceRefetch({ currentArg, previousArg }) {
          return currentArg !== previousArg;
        },
        providesTags: ['UserSongs'],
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
          const error = response?.error as any;
          ToastErrorMessage({
            title: response?.message,
            message: error?.message || error,
          });
          return response;
        },
        forceRefetch({ currentArg, previousArg }) {
          return currentArg !== previousArg;
        },
        providesTags: ['Songs'],
      }),
      // region Get Single Song
      getSong: build.query<ISong, IUnsafeObject>({
        query: ({ songId, source, title }) => {
          return {
            url: `/songs/${songId}`,
            method: 'get',
            headers: {
              accept: 'application/json',
              'Content-Type': 'application/json',
            },
            params: { source, title },
            clientRequest: source
              ? (api: IBaseQueryApi) => {
                  const state = api.getState() as any;
                  const song = state?.contextSlice.songs.find(
                    (s: any) => s?.id == songId,
                  );
                  if (song) {
                    return { data: { data: song } };
                  }
                  return {
                    error: {
                      message: 'Song not found',
                      statusCode: 404,
                      server: true,
                    },
                  };
                }
              : null,
          };
        },
        transformResponse: async (
          response: IApiResponse<ISong>,
          _meta,
          _arg,
        ) => {
          return response.data;
        },
        transformErrorResponse: (
          response: IApiResponse<IUnsafeObject>,
          _meta,
          arg,
        ) => {
          const error = response?.error as any;
          ToastErrorMessage({
            title: response?.message,
            message: error?.message || error,
            redirect:
              response?.statusCode == 404
                ? (arg?.redirectTo ?? '/songs')
                : null,
          });
          return response;
        },
        forceRefetch({ currentArg, previousArg }) {
          return currentArg !== previousArg;
        },
        providesTags: ['Song'],
      }),
      // region Update Song Form
      updateSong: build.mutation({
        query: (payload) => {
          const formData = new FormData();
          formData.append('title', payload.data.title);
          formData.append('description', payload.data.description);
          formData.append('file', payload.data.image);
          return {
            url: `/songs/${payload?.songId}`,
            method: 'PUT',
            headers: {
              accept: 'application/json',
              'Content-Type': 'multipart/form-data',
            },
            data: formData,
          };
        },
        transformResponse: async (response: IApiResponse) => {
          if (response?.success) {
            ToastSuccessMessage({
              title: 'Update Success',
              message: response?.message as string,
            });
          }
          return response?.data;
        },
        transformErrorResponse: (response: IApiResponse, _meta, _arg) => {
          if (!response?.success) {
            const errorTitle =
              response?.statusCode === HttpStatus.BAD_REQUEST
                ? response?.message
                : 'Update Failed';
            const errorMessage =
              response?.statusCode === HttpStatus.BAD_REQUEST
                ? (response?.error as any)?.[0]?.message
                : response?.message;
            ToastErrorMessage({
              title: errorTitle,
              message: errorMessage,
            });
          }
          return response?.data;
        },
        invalidatesTags: ['Song'],
      }),
      // region Update Song
      updateSongFields: build.mutation({
        query: (payload) => {
          return {
            url: `/songs/${payload?.songId}`,
            method: 'PATCH',
            headers: {
              accept: 'application/json',
              'Content-Type': 'application/json',
            },
            data: payload?.data,
          };
        },
        transformResponse: async (response: IApiResponse, _meta, arg) => {
          if (response?.success) {
            if (
              !Object.hasOwn(arg?.data, 'like_count') &&
              !Object.hasOwn(arg?.data, 'play_count')
            ) {
              ToastSuccessMessage({
                title: 'Update Success',
                message: response?.message as string,
              });
            }
          }
          return response?.data;
        },
        transformErrorResponse: (response: IApiResponse, _meta, _arg) => {
          if (!response?.success) {
            ToastErrorMessage({
              title: 'Update Failed',
              message: response?.message as string,
            });
          }
          return response?.data;
        },
        invalidatesTags: ['UserSongs', 'Songs', 'Song'],
      }),
      getStyles: build.query<IUnsafeObject<any>, IUnsafeObject>({
        query: (query) => {
          return {
            url: `/songs/styles`,
            method: 'get',
            headers: {
              accept: 'application/json',
              'Content-Type': 'application/json',
            },
            params: query,
          };
        },
        transformResponse: async (
          response: IApiResponse<IUnsafeObject<any>>,
          _meta,
          _arg,
        ) => {
          return response?.data;
        },
        transformErrorResponse: (
          response: IApiResponse<IUnsafeObject>,
          _meta,
          _arg,
        ) => {
          const error = response?.error as any;
          ToastErrorMessage({
            title: response?.message,
            message: error?.message || error,
          });
          return response;
        },
        forceRefetch({ currentArg, previousArg }) {
          return currentArg !== previousArg;
        },
        providesTags: ['Styles'],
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
  useGetSongQuery,
  useUpdateSongMutation,
  useUpdateSongFieldsMutation,
  useUploadSongMutation,
  useGetStylesQuery,
} = SongSlice;
