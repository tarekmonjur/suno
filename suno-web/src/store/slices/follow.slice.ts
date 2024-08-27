'use client';

import { createApi } from '@reduxjs/toolkit/query/react';
import { axiosBaseQuery } from '@/store/client/apiBaseQuery';
import { IApiResponse, IUserProfile } from '@/shared/types';
import { toast } from 'react-toastify';
import { ToastSuccessMessage } from '@/components/wrapper';
// import { ToastSuccessMessage, ToastErrorMessage } from '@/components/wrapper';

export const FollowSlice = createApi({
  reducerPath: 'followSlice',
  baseQuery: axiosBaseQuery({
    baseUrl: '',
  }),
  tagTypes: ['Following', 'Follower'],
  endpoints(build) {
    return {
      // #region Get Followers
      getFollowers: build.query({
        query: (payload) => {
          return {
            url: `/user/followers`,
            method: 'GET',
            headers: {
              accept: 'application/json',
              'Content-Type': 'application/json',
            },
            params: payload,
          };
        },
        transformResponse: async (response: IApiResponse, _meta, _arg) => {
          const responseData = response?.data as IUserProfile[];
          return responseData;
        },
        transformErrorResponse: (response: IApiResponse, _meta, _arg) => {
          return response;
        },
        forceRefetch({ currentArg, previousArg }) {
          return currentArg !== previousArg;
        },
        providesTags: ['Follower'],
      }),
      // #region Get Followings
      getFollowings: build.query<any, any>({
        query: (payload: any) => {
          return {
            url: `/user/followings`,
            method: 'GET',
            headers: {
              accept: 'application/json',
              'Content-Type': 'application/json',
            },
            params: payload,
          };
        },
        transformResponse: async (response: IApiResponse, _meta, _arg) => {
          const responseData = response?.data as IUserProfile;
          return responseData;
        },
        transformErrorResponse: (response: IApiResponse, _meta, _arg) => {
          return response;
        },
        forceRefetch({ currentArg, previousArg }) {
          return currentArg !== previousArg;
        },
        providesTags: ['Following'],
      }),
      // #region Follow-Unfollow
      updateFollow: build.mutation<IUserProfile, any>({
        query: (payload: any) => {
          return {
            url: '/user/follow',
            method: 'POST',
            headers: {
              accept: 'application/json',
              'Content-Type': 'application/json',
            },
            data: payload,
          };
        },
        transformResponse: async (response: IApiResponse, _meta, _arg) => {
          const responseData = response?.data as IUserProfile;
          return responseData;
        },
        transformErrorResponse: (response: IApiResponse, _meta, _arg) => {
          return response;
        },
        invalidatesTags: ['Follower', 'Following'],
      }),
      // #region Remove Follower
      removeFollower: build.mutation<IUserProfile, any>({
        query: (payload: any) => {
          return {
            url: '/user/followers',
            method: 'DELETE',
            headers: {
              accept: 'application/json',
              'Content-Type': 'application/json',
            },
            data: payload,
          };
        },
        transformResponse: async (response: IApiResponse, _meta, _arg) => {
          const responseData = response?.data as IUserProfile;

          ToastSuccessMessage({
            title: response?.message,
          });

          return responseData;
        },
        transformErrorResponse: (response: IApiResponse, _meta, _arg) => {
          return response;
        },
        invalidatesTags: ['Follower', 'Following'],
      }),
    };
  },
});

export const {
  useGetFollowersQuery,
  useGetFollowingsQuery,
  useUpdateFollowMutation,
  useRemoveFollowerMutation,
} = FollowSlice;
