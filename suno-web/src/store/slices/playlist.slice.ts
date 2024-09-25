'use client';

import { createApi } from '@reduxjs/toolkit/query/react';
import { axiosBaseQuery, IBaseQueryApi } from '@/store/client/apiBaseQuery';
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
      // #region Create Playlist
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
              title: 'Create Playlist',
              message: response?.message as string,
            });
          }
          return response;
        },
        invalidatesTags: ['UserPlaylist'],
      }),
      // #region Get User Playlists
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
      // #region Get Playlist Details
      getPlaylist: build.query<IPlaylistData, IUnsafeObject>({
        query: ({ playlistId, source }) => {
          return {
            url: `/playlists/${playlistId}`,
            method: 'GET',
            headers: {
              accept: 'application/json',
              'Content-Type': 'application/json',
            },
            params: { source },
            clientRequest: source
              ? (api: IBaseQueryApi) => {
                  const state = api.getState() as any;
                  const playlist = state?.contextSlice.playlists.find(
                    (s: any) => s?.id == playlistId,
                  );
                  if (playlist) {
                    return { data: { data: playlist, statusCode: 200 } };
                  }
                  return {
                    error: {
                      message: 'Playlist not found',
                      statusCode: 404,
                      server: true,
                    },
                  };
                }
              : null,
          };
        },
        transformResponse: async (response: IApiResponse<IPlaylistData>) => {
          return response?.data;
        },
        transformErrorResponse: (response: IApiResponse, _meta, arg) => {
          if (!response?.success) {
            ToastErrorMessage({
              title: 'Get Playlist',
              message: response?.message as string,
              redirect:
                response?.statusCode == 404
                  ? (arg?.redirectTo ?? '/playlists')
                  : null,
            });
          }
          return response?.data;
        },
        forceRefetch() {
          return true;
        },
        providesTags: ['Playlist'],
      }),
      // #region Update Playlist PUT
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
              title: 'Update Playlist',
              message: response?.message as string,
            });
          }
          return response?.data;
        },
        invalidatesTags: ['Playlist', 'UserPlaylist'],
      }),
      // #region Update Playlist PATCH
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
        transformResponse: async (response: IApiResponse, _meta, arg) => {
          if (response?.success) {
            if (
              !Object.hasOwn(arg?.data, 'like_count') &&
              !Object.hasOwn(arg?.data, 'play_count')
            ) {
              ToastSuccessMessage({
                title: 'Playlist Success',
                message: response?.message as string,
              });
            }
          }
          return response?.data;
        },
        transformErrorResponse: (response: IApiResponse, _meta, _arg) => {
          if (!response?.success) {
            ToastErrorMessage({
              title: 'Update Playlist',
              message: response?.message as string,
            });
          }
          return response?.data;
        },
        invalidatesTags: ['Playlist', 'Playlists', 'UserPlaylist'],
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
              title: 'Remove Song from Playlist',
              message: response?.message as string,
            });
          }
          return response?.data;
        },
        invalidatesTags: ['Playlist', 'UserPlaylist'],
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
              title: 'Add Song to Playlist',
              message: response?.message as string,
            });
          }
          return response?.data;
        },
        invalidatesTags: ['Playlists', 'UserPlaylist'],
      }),
      // region Get Playlists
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
              title: 'Get Playlists',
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
  useGetPlaylistQuery,
  useUpdatePlaylistMutation,
  useUpdatePlaylistFormMutation,
  useAddSongToPlaylistMutation,
  useRemoveSongFromPlaylistMutation,
} = PlaylistSlice;
