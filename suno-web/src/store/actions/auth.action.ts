'use client';

import { createAsyncThunk } from '@reduxjs/toolkit';
import {
  HttpStatus,
  IAuthSliceState,
  IAuthUser,
  IUnsafeObject,
} from '@/shared/types';
import apiClient from '@/store/client/apiClient';
import { FirebaseClient } from '@/lib/firebase/firebaseClient';
import Cookies from 'js-cookie';
import { X_NEXT_TOKEN } from '@/shared/const';
import { prepareAuthResponse } from '../slices/auth.slice';

const setAuthTokenToCookie = (accessToken: string) => {
  Cookies.set(X_NEXT_TOKEN, accessToken, {
    expires: 7, // days
    domain: process.env.NEXT_PUBLIC_DOMAIN,
    path: '/',
    sameSite: 'Lax',
    secure: false,
  });
};

const removeAuthTokenFromCookie = () => {
  Cookies.remove(X_NEXT_TOKEN, {
    domain: process.env.NEXT_PUBLIC_DOMAIN,
    path: '/',
    sameSite: 'Lax',
    secure: false,
  });
};

const getAuthTokenFromCookie = (): string | undefined => {
  try {
    return Cookies.get(X_NEXT_TOKEN);
  } catch (err) {
    return undefined;
  }
};

const authSignin = createAsyncThunk(
  'auth/signin',
  async (payload: IUnsafeObject, thunkAPI) => {
    try {
      const response = await apiClient.request({
        method: 'post',
        url: '/auth/signin',
        data: payload,
      });

      if (
        response?.data?.success &&
        response?.data?.statusCode == HttpStatus.OK
      ) {
        const fbCredentials = await FirebaseClient.authWithCustomToken(
          response?.data?.data?.accessToken,
        );
        response.data.data = {
          ...response.data.data,
          ...fbCredentials?.user,
        };
      }
      setAuthTokenToCookie(response?.data?.data?.accessToken);

      return response.data;
    } catch (error) {
      console.log('failed auth login', error);
      return thunkAPI.rejectWithValue(error);
    }
  },
);

const authSignup = createAsyncThunk(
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

const authProviderSignin = createAsyncThunk(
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

      if (
        response?.data?.success &&
        response?.data?.statusCode == HttpStatus.OK
      ) {
        const fbCredentials = await FirebaseClient.authWithCustomToken(
          response?.data?.data?.accessToken,
        );
        response.data.data = {
          ...response.data.data,
          ...fbCredentials?.user,
        };
      }
      setAuthTokenToCookie(response?.data?.data?.accessToken);

      return response.data;
    } catch (error) {
      console.log('failed auth login', error);
      return thunkAPI.rejectWithValue(error);
    }
  },
);

const authProviderSignup = createAsyncThunk(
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

      if (
        response?.data?.success &&
        response?.data?.statusCode == HttpStatus.OK
      ) {
        const fbCredentials = await FirebaseClient.authWithCustomToken(
          response?.data?.data?.accessToken,
        );
        response.data.data = {
          ...response.data.data,
          ...fbCredentials?.user,
        };
      }
      setAuthTokenToCookie(response?.data?.data?.accessToken);

      return response.data;
    } catch (error) {
      console.log('failed auth signup', error);
      return thunkAPI.rejectWithValue(error);
    }
  },
);

const authSignout = createAsyncThunk(
  'auth/signout',
  async (_payload, thunkAPI) => {
    try {
      const state = thunkAPI.getState() as { authSlice: IAuthSliceState };
      const accessToken = state?.authSlice?.user?.accessToken ?? '';
      const response = await apiClient.request({
        method: 'get',
        url: '/auth/signout',
        headers: {
          Authorization: `bearer ${accessToken}`,
        },
      });
      removeAuthTokenFromCookie();
      await FirebaseClient.authSignOut();

      return response.data;
    } catch (error) {
      console.log('failed auth logout', error);
      return thunkAPI.rejectWithValue(error);
    }
  },
);

const authSendForgotPasswordEmail = createAsyncThunk(
  'auth/sendForgotPasswordEmail',
  async (email: string, thunkAPI) => {
    try {
      await FirebaseClient.authSendPasswordResetEmail(email);

      return {
        success: true,
        message:
          'Password reset email sent! Please check your inbox to continue with the password reset process.',
      };
    } catch (error) {
      console.log('failed auth forgot password', error);
      return thunkAPI.rejectWithValue(error);
    }
  },
);

const authSendVerifyEmail = createAsyncThunk(
  'auth/sendVerifyEmail',
  async (payload: IUnsafeObject, thunkAPI) => {
    try {
      const response = await apiClient.request({
        method: 'post',
        url: '/auth/verify-email',
        data: payload,
      });

      return response.data;
    } catch (error) {
      console.log('failed send verify email', error);
      return thunkAPI.rejectWithValue(error);
    }

    // try {

    //   await FirebaseClient.sendEmailVerification(email);

    //   return {
    //     success: true,
    //     message:
    //       'Email verification link sent! Please check your inbox to continue with the verify process.',
    //   };
    // } catch (error) {
    //   console.log('failed auth forgot password', error);
    //   return thunkAPI.rejectWithValue(error);
    // }
  },
);

const authVerifyEmail = createAsyncThunk(
  'auth/verifyEmail',
  async (payload: IUnsafeObject, thunkAPI) => {
    try {
      const response = await apiClient.request({
        method: 'get',
        url: '/auth/verify-email',
        params: payload,
      });

      return response.data;
    } catch (error) {
      console.log('failed verify email', error);
      return thunkAPI.rejectWithValue(error);
    }
  },
);

const authToken = createAsyncThunk('auth/token', async (_: any, thunkAPI) => {
  try {
    const state = thunkAPI.getState() as { authSlice: IAuthSliceState };
    const tokenExpiredTime = state?.authSlice?.user?.tokenExpireAt ?? 0;
    const expiredTime = new Date(
      new Date().setMinutes(new Date().getMinutes() + 1),
    ).getTime();
    if (tokenExpiredTime <= expiredTime) {
      const result = await new Promise((resolve, _reject) => {
        FirebaseClient.auth.onAuthStateChanged(async (authUser) => {
          if (authUser?.uid) {
            const newToken = await authUser.getIdTokenResult(true);
            const user = prepareAuthResponse({
              ...authUser,
              accessToken: newToken.token,
              tokenExpireAt: new Date(newToken?.expirationTime).getTime(),
            });
            setAuthTokenToCookie(user?.accessToken);
            resolve(user);
          } else {
            resolve(null);
          }
        });
      });
      return result as IAuthUser;
    }

    return state?.authSlice?.user;
  } catch (error) {
    console.log('failed auth refresh token', error);
    return thunkAPI.rejectWithValue(error);
  }
});

export {
  setAuthTokenToCookie,
  removeAuthTokenFromCookie,
  getAuthTokenFromCookie,
  authSignin,
  authSignup,
  authProviderSignin,
  authProviderSignup,
  authSignout,
  authSendForgotPasswordEmail,
  authToken,
  authVerifyEmail,
  authSendVerifyEmail,
};
