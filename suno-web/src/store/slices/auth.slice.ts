import { createSelector, createSlice } from '@reduxjs/toolkit';
import { REHYDRATE } from 'redux-persist';
import { IAuthSliceState, IUnsafeObject } from '@/shared/types';
import { TAppState } from '@/store';
import {
  authSignin,
  authSignout,
  authSignup,
  authProviderSignin,
  authProviderSignup,
  authRefreshToken,
} from '@/store/actions';

const AuthSliceName = 'authSlice';

const initialState: IAuthSliceState = {
  user: null,
  isLoading: false,
  errors: null,
};

export const AuthSlice = createSlice({
  name: AuthSliceName,
  initialState,
  reducers: {
    logout(state, action) {
      console.log(action);
      state.user = null;
    },
    reloadAuth(state, action) {
      state.isLoading = action.payload ?? true;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(REHYDRATE, (state, _action) => {
      // console.log('AuthSlice REHYDRATE', { state, _action });
      if (state.errors?.statusCode === 401 && state.user) {
        state.user = { ...state.user, access_token: null };
      }
    });

    // login action
    builder.addCase(authSignin.pending, (state) => {
      state.isLoading = true;
    });
    builder.addCase(authSignin.fulfilled, (state, action) => {
      state.isLoading = false;
      state.user = state.user = action.payload?.data;
    });
    builder.addCase(authSignin.rejected, (state, action) => {
      state.isLoading = false;
      state.errors = action.payload as IUnsafeObject;
    });

    // login provider action
    builder.addCase(authProviderSignin.pending, (state) => {
      state.isLoading = true;
    });
    builder.addCase(authProviderSignin.fulfilled, (state, action) => {
      state.isLoading = false;
      state.user = action.payload?.data;
    });
    builder.addCase(authProviderSignin.rejected, (state, action) => {
      state.isLoading = false;
      state.errors = action.payload as IUnsafeObject;
    });

    // signup action
    builder.addCase(authSignup.pending, (state) => {
      state.isLoading = true;
    });
    builder.addCase(authSignup.fulfilled, (state, action) => {
      state.isLoading = false;
      if (action.payload?.statusCode === 200 && action.payload?.data) {
        state.user = action.payload?.data;
      }
    });
    builder.addCase(authSignup.rejected, (state, action) => {
      state.isLoading = false;
      state.errors = action.payload as IUnsafeObject;
    });

    // signup provider action
    builder.addCase(authProviderSignup.pending, (state) => {
      state.isLoading = true;
    });
    builder.addCase(authProviderSignup.fulfilled, (state, action) => {
      state.isLoading = false;
      if (action.payload?.statusCode === 200 && action.payload?.data) {
        state.user = action.payload?.data;
      }
    });
    builder.addCase(authProviderSignup.rejected, (state, action) => {
      state.isLoading = false;
      state.errors = action.payload as IUnsafeObject;
    });

    // login-out action
    builder.addCase(authSignout.pending, (state) => {
      state.isLoading = true;
    });
    builder.addCase(authSignout.fulfilled, (state) => {
      state.isLoading = false;
      state.user = null;
    });
    builder.addCase(authSignout.rejected, (state, action) => {
      state.isLoading = false;
      state.errors = action.payload as IUnsafeObject;
      if (state.errors.statusCode === 401) {
        state.user = null;
      }
    });

    // refresh token action
    builder.addCase(authRefreshToken.pending, (state) => {
      state.isLoading = true;
    });
    builder.addCase(authRefreshToken.fulfilled, (state, action) => {
      state.isLoading = false;
      state.user = {
        ...(state.user ?? {}),
        ...(action.payload?.data ?? {}),
      };
    });
    builder.addCase(authRefreshToken.rejected, (state, action) => {
      state.isLoading = false;
      state.errors = action.payload as IUnsafeObject;
      state.user = null;
    });
  },
});

const authState = (state: TAppState) => state.authSlice;
export const authLoadingSelector = createSelector(
  (state: TAppState) => state.authSlice,
  (auth) => auth.isLoading,
);
export const userSelector = createSelector(authState, (auth) => auth.user);
export const accessTokenSelector = createSelector(
  userSelector,
  (user) => !!user?.access_token,
);
export const accessTokeExpiredSelector = createSelector(
  userSelector,
  (user) => {
    let isExpired = true;
    if (user?.access_token_expires_in) {
      let expireIn = user?.access_token_expires_in as string;
      expireIn += 'Z';
      isExpired = new Date(expireIn) < new Date();
    }
    return isExpired;
  },
);

export const { logout, reloadAuth } = AuthSlice.actions;
export const AuthReducer = AuthSlice.reducer;
