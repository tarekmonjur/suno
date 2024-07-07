import { ThunkDispatch } from '@reduxjs/toolkit';
import { BaseQueryFn } from '@reduxjs/toolkit/query/react';
import { AxiosRequestConfig } from 'axios';
import { reloadAuth } from '@/store';
import { authRefreshToken } from '@/store/actions';
import { IApiResponse, IAuthSliceState } from '@/shared/types';
import apiClient from './apiClient';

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
      extraConfig?: AxiosRequestConfig;
    },
    unknown,
    IApiResponse
  > =>
  async (
    { url, method, data, params, headers, extraConfig },
    api: IBaseQueryApi,
  ) => {
    // console.log(url, api);
    try {
      const state = api.getState() as { authSlice: IAuthSliceState };
      const accessToken = state?.authSlice?.user?.access_token ?? '';
      headers = {
        ...headers,
        Authorization: `bearer ${accessToken}`,
      };
      const result = await apiClient.request({
        url,
        method,
        data,
        params,
        headers,
        ...extraConfig,
      });

      return result;
    } catch (errors) {
      const error = errors as IApiResponse;
      // console.log('axiosBaseQuery', error);
      if (error?.statusCode === 401) {
        api.dispatch(reloadAuth(true));
        api.dispatch(authRefreshToken());
      }
      return {
        error,
      };
    }
  };
