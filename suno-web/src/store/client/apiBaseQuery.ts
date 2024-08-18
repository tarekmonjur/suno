'use client';

import { ThunkDispatch } from '@reduxjs/toolkit';
import { BaseQueryFn } from '@reduxjs/toolkit/query/react';
import { AxiosRequestConfig } from 'axios';
import { authAction } from '@/store';
import { IApiError, IApiResponse, IAuthSliceState } from '@/shared/types';
import apiClient from './apiClient';
import { authToken, getAuthTokenFromCookie } from '@/store/actions';

export interface IBaseQueryApi {
  signal: AbortSignal;
  dispatch: ThunkDispatch<any, any, any>;
  getState: () => unknown;
}

export const axiosBaseQuery =
  (
    { baseUrl }: { baseUrl: string } = { baseUrl: '' },
  ): BaseQueryFn<
    {
      url: string;
      method?: AxiosRequestConfig['method'];
      data?: AxiosRequestConfig['data'];
      params?: AxiosRequestConfig['params'];
      headers?: AxiosRequestConfig['headers'];
      extraConfig?: AxiosRequestConfig<any>;
      clientRequest?:
        | ((api: IBaseQueryApi) => { data?: { data: any }; error?: any })
        | null;
    },
    unknown,
    IApiResponse
  > =>
  async (
    { url, method, data, params, headers, extraConfig, clientRequest },
    api: IBaseQueryApi,
  ) => {
    if (clientRequest) {
      const result = clientRequest(api);
      if (result?.error?.server !== true) {
        return result;
      }
    }

    try {
      const state = api.getState() as { authSlice: IAuthSliceState };
      const tokenExpiredTime = state?.authSlice?.user?.tokenExpireAt ?? 0;
      const expiredTime = new Date(
        new Date().setMinutes(new Date().getMinutes() - 2),
      ).getTime();
      let accessToken =
        state?.authSlice?.user?.accessToken || getAuthTokenFromCookie();
      if (tokenExpiredTime > expiredTime) {
        const user = await api.dispatch(authToken({})).unwrap();
        accessToken = user?.accessToken;
      }

      // console.log({ accessToken, baseUrl: baseUrl + url });
      headers = {
        ...headers,
        Authorization: `bearer ${accessToken}`,
      };
      const result = await apiClient.request({
        url: baseUrl + url,
        method,
        data,
        params,
        headers,
        ...extraConfig,
      });

      return { data: result?.data };
    } catch (errors) {
      const error = errors as IApiResponse;
      // console.log('axiosBaseQuery', error);
      if (error?.statusCode === 401) {
        error.message = 'Something was wrong.Try again.';
        if (typeof error?.error === 'object') {
          error.error = {
            ...error?.error,
            message: 'Suggested to refresh the page.',
          } as IApiError;
        }
        await api.dispatch(authToken({}));
      }
      return {
        error,
      };
    }
  };
