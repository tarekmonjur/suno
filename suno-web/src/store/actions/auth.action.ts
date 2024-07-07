import { createAsyncThunk } from '@reduxjs/toolkit';
import { HttpStatus, IAuthSliceState, IUnsafeObject } from '@/shared/types';
import apiClient from '@/store/client/apiClient';
import { FirebaseClient } from '@/lib/firebase/firebaseClient';

export const authSignin = createAsyncThunk(
  'auth/signin',
  async (payload: IUnsafeObject, thunkAPI) => {
    try {
      const response = await apiClient.request({
        method: 'post',
        url: '/auth/signin',
        data: payload,
      });

      if (response?.data?.success && response?.data?.statusCode == HttpStatus.OK) {
        const fbCredentials = await FirebaseClient.authWithCustomToken(response?.data?.data?.accessToken);
        response.data.data = {
          ...response.data.data,
          ...fbCredentials?.user,
        }
      }

      return response.data;
    } catch (error) {
      console.log('failed auth login', error);
      return thunkAPI.rejectWithValue(error);
    }
  },
);

export const authSignup = createAsyncThunk(
  'auth/signup',
  async (payload: IUnsafeObject, thunkAPI) => {
    try {
      const response = await apiClient.request({
        method: 'post',
        url: '/auth/signup',
        data: payload,
      });

      return response.data;
    } catch (error) {
      console.log('failed auth signup', error);
      return thunkAPI.rejectWithValue(error);
    }
  },
);

export const authProviderSignin = createAsyncThunk(
  'auth/providerSignin',
  async (providerToken: string, thunkAPI) => {
    try {
      const response = await apiClient.request({
        method: 'post',
        url: '/auth/signin',
        headers: {
          'x-provider-token': providerToken,
        },
      });

      if (response?.data?.success && response?.data?.statusCode == HttpStatus.OK) {
        await FirebaseClient.authWithCustomToken(response?.data?.data?.accessToken);
      }

      return response.data;
    } catch (error) {
      console.log('failed auth login', error);
      return thunkAPI.rejectWithValue(error);
    }
  },
);

export const authProviderSignup = createAsyncThunk(
  'auth/providerSignup',
  async (providerToken: string, thunkAPI) => {
    try {
      const response = await apiClient.request({
        method: 'post',
        url: '/auth/signup',
        headers: {
          'x-provider-token': providerToken,
        },
      });

      if (response?.data?.success && response?.data?.statusCode == HttpStatus.OK) {
        await FirebaseClient.authWithCustomToken(response?.data?.data?.accessToken);
      }

      return response.data;
    } catch (error) {
      console.log('failed auth signup', error);
      return thunkAPI.rejectWithValue(error);
    }
  },
);

export const authSignout = createAsyncThunk(
  'auth/signout',
  async (_payload, thunkAPI) => {
    try {
      const state = thunkAPI.getState() as { authSlice: IAuthSliceState };
      const session_id = state?.authSlice?.user?.session_id;
      const accessToken = state?.authSlice?.user?.access_token ?? '';
      const response = await apiClient.request({
        method: 'post',
        url: '/auth/signout',
        params: { session_id },
        headers: {
          Authorization: `bearer ${accessToken}`,
        },
      });

      return response.data;
    } catch (error) {
      console.log('failed auth logout', error);
      return thunkAPI.rejectWithValue(error);
    }
  },
);

export const authSendForgotPasswordEmail = createAsyncThunk(
  'auth/sendForgotPasswordEmail',
  async (email: string, thunkAPI) => {
    try {
      await FirebaseClient.authSendPasswordResetEmail(email);

      return {success: true, message: 'Password reset email sent! Please check your inbox to continue with the password reset process.'};
    } catch (error) {
      console.log('failed auth forgot password', error);
      return thunkAPI.rejectWithValue(error);
    }
  },
);

export const authRefreshToken = createAsyncThunk(
  'token/refresh',
  async (_payload, thunkAPI) => {
    try {
      const { authSlice } = thunkAPI.getState() as {
        authSlice: IAuthSliceState;
      };

      const token = authSlice?.user?.refresh_token;
      if (!token) {
        throw new Error('token not found');
      }

      const response = await apiClient.request({
        method: 'post',
        url: '/token/refresh',
        params: { token },
      });

      return response.data;
    } catch (error) {
      console.log('failed token refresh', error);
      return thunkAPI.rejectWithValue(error);
    }
  },
);
