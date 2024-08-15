'use client';

import { createApi } from '@reduxjs/toolkit/query/react';
import { axiosBaseQuery } from '@/store/client/apiBaseQuery';
import { IApiResponse, IUnsafeObject, IUserProfile } from '@/shared/types';
import { ToastSuccessMessage, ToastErrorMessage } from '@/components/wrapper';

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
    };
  },
});

export const { useGetUserSubscriptionQuery, useGetSubscriptionProductsQuery } =
  SubscriptionSlice;
