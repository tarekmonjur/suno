'use client';

import { createApi } from '@reduxjs/toolkit/query/react';
import { axiosBaseQuery } from '@/store/client/apiBaseQuery';
import { IApiResponse } from '@/shared/types';
import { ToastSuccessMessage, ToastErrorMessage } from '@/components/wrapper';

export const PrivacySlice = createApi({
  reducerPath: 'privacySlice',
  baseQuery: axiosBaseQuery({
    baseUrl: '',
  }),
  tagTypes: ['Privacy'],
  endpoints(build) {
    return {
      // #region Update Profile
      updateUsernameOrPassword: build.mutation({
        query: (payload) => {
          return {
            url: '/user/privacy',
            method: 'POST',
            headers: {
              accept: 'application/json',
              'Content-Type': 'application/json',
            },
            data: payload,
          };
        },
        transformResponse: async (response: IApiResponse, _meta, _arg) => {
          if (response?.success) {
            ToastSuccessMessage({
              title: 'User Privacy Updated',
              message: response?.message as string,
            });
          }
          return response?.data;
        },
        transformErrorResponse: (response: IApiResponse, _meta, _arg) => {
          if (!response?.success) {
            ToastErrorMessage({
              title: 'User Privacy Update Error',
              message:
                response?.statusCode === 401
                  ? response?.message
                  : Array.isArray(response?.error) && response.error.length > 0
                    ? response.error[0]?.message || ''
                    : response?.message || '',
            });
          }
          return response?.data;
        },
        invalidatesTags: ['Privacy'],
      }),

      // #region Delete Account
      deleteUserAccount: build.mutation({
        query: (_payload) => {
          return {
            url: '/user/privacy',
            method: 'DELETE',
            headers: {
              accept: 'application/json',
              'Content-Type': 'application/json',
            },
          };
        },
        transformResponse: async (response: IApiResponse, _meta, _arg) => {
          if (response?.success) {
            ToastSuccessMessage({
              title: 'Account Deleted',
              message: response?.message as string,
            });
          }
          return response?.data;
        },
        transformErrorResponse: (response: IApiResponse, _meta, _arg) => {
          if (!response?.success) {
            ToastErrorMessage({
              title: 'Account Delete Error',
              message: response?.message as string,
            });
          }
          return response?.data;
        },
        invalidatesTags: ['Privacy'],
      }),
    };
  },
});

export const {
  useUpdateUsernameOrPasswordMutation,
  useDeleteUserAccountMutation,
} = PrivacySlice;
