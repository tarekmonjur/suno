'use client';

import { createApi } from '@reduxjs/toolkit/query/react';
import { axiosBaseQuery } from '@/store/client/apiBaseQuery';
import {
  HttpStatus,
  IApiResponse,
  IUnsafeObject,
  IUserProfile,
} from '@/shared/types';
import { ToastErrorMessage, ToastSuccessMessage } from '@/components/wrapper';

export const SubscriptionSlice = createApi({
  reducerPath: 'subscriptionSlice',
  baseQuery: axiosBaseQuery({
    baseUrl: '',
  }),
  tagTypes: ['Subscription', 'Products'],
  endpoints(build) {
    return {
      // region User Subscription
      getUserSubscription: build.query<IUserProfile, void>({
        query: () => {
          return {
            url: `/subscription`,
            method: 'get',
            headers: {
              accept: 'application/json',
              'Content-Type': 'application/json',
            },
          };
        },
        transformResponse: async (
          response: IApiResponse<IUserProfile>,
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
        providesTags: ['Subscription'],
      }),
      // region Get Products
      getSubscriptionProducts: build.query<IApiResponse<IUnsafeObject[]>, void>(
        {
          query: () => {
            return {
              url: `/products`,
              method: 'get',
              headers: {
                accept: 'application/json',
                'Content-Type': 'application/json',
              },
            };
          },
          transformResponse: async (
            response: IApiResponse<IUnsafeObject[]>,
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
          providesTags: ['Products'],
        },
      ),
      // #region Create Subscription
      createSubscription: build.mutation<
        IUnsafeObject<any>,
        IUnsafeObject<any>
      >({
        query: (payload: any) => {
          return {
            url: `/subscription`,
            method: 'post',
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
              title: 'Checkout Success',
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
                : 'Checkout Failed';
            const errorMessage =
              response?.statusCode === HttpStatus.BAD_REQUEST
                ? (response?.error as any)?.[0]?.message
                : response?.message;
            ToastErrorMessage({
              title: errorTitle,
              message: errorMessage,
            });
          }
          return response?.error;
        },
        invalidatesTags: ['Subscription'],
      }),
      // #region Update Subscription
      updateSubscription: build.mutation<
        IUnsafeObject<any>,
        IUnsafeObject<any>
      >({
        query: (payload: any) => {
          return {
            url: `/subscription`,
            method: 'put',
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
          return response?.error;
        },
        invalidatesTags: ['Subscription'],
      }),
      // #region Cancel Subscription
      cancelSubscription: build.mutation<
        IUnsafeObject<any>,
        IUnsafeObject<any>
      >({
        query: (payload: any) => {
          return {
            url: `/subscription`,
            method: 'delete',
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
              title: 'Cancel Success',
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
                : 'Cancel Failed';
            const errorMessage =
              response?.statusCode === HttpStatus.BAD_REQUEST
                ? (response?.error as any)?.[0]?.message
                : response?.message;
            ToastErrorMessage({
              title: errorTitle,
              message: errorMessage,
            });
          }
          return response?.error;
        },
        invalidatesTags: ['Subscription'],
      }),
    };
  },
});

export const {
  useGetUserSubscriptionQuery,
  useGetSubscriptionProductsQuery,
  useCreateSubscriptionMutation,
  useUpdateSubscriptionMutation,
  useCancelSubscriptionMutation,
} = SubscriptionSlice;
