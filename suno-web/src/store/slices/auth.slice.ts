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
  authSendForgotPasswordEmail,
  setAuthTokenToCookie,
} from '@/store/actions';
import { FirebaseClient } from '@/lib/firebase/firebaseClient';

const AuthSliceName = 'authSlice';

const initialState: IAuthSliceState = {
  user: null,
  isLoading: false,
  result: null,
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
    reset(state, action) {
      if (action?.payload?.result) {
        state.result = null;
      }
      if (action?.payload?.user) {
        state.result = null;
      }
      if (action?.payload?.isLoading) {
        state.isLoading = false;
      }
    },
    updateUser(state, action) {
      state.user = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(REHYDRATE, (state, _action) => {
      // console.log('AuthSlice REHYDRATE', { state, _action });
      if (state.result?.statusCode === 401 && state.user) {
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
      state.result = { ...action.payload, redirectTo: '/' };
    });
    builder.addCase(authSignin.rejected, (state, action) => {
      state.isLoading = false;
      state.result = action.payload as IUnsafeObject;
      state.user = null;
    });

    // login provider action
    builder.addCase(authProviderSignin.pending, (state) => {
      state.isLoading = true;
    });
    builder.addCase(authProviderSignin.fulfilled, (state, action) => {
      state.isLoading = false;
      state.user = action.payload?.data;
      state.result = { ...action.payload, redirectTo: '/' };
    });
    builder.addCase(authProviderSignin.rejected, (state, action) => {
      state.isLoading = false;
      state.result = action.payload as IUnsafeObject;
      state.user = null;
    });

    // signup action
    builder.addCase(authSignup.pending, (state) => {
      state.isLoading = true;
    });
    builder.addCase(authSignup.fulfilled, (state, action) => {
      state.isLoading = false;
      if (action.payload?.statusCode === 200) {
        state.user = action.payload?.data;
        state.result = { ...action.payload, redirectTo: '/signin' };
      }
    });
    builder.addCase(authSignup.rejected, (state, action) => {
      state.isLoading = false;
      state.result = action.payload as IUnsafeObject;
      state.user = null;
    });

    // signup provider action
    builder.addCase(authProviderSignup.pending, (state) => {
      state.isLoading = true;
    });
    builder.addCase(authProviderSignup.fulfilled, (state, action) => {
      state.isLoading = false;
      if (action.payload?.statusCode === 200) {
        state.user = action.payload?.data;
        state.result = { ...action.payload, redirectTo: '/' };
      }
    });
    builder.addCase(authProviderSignup.rejected, (state, action) => {
      state.isLoading = false;
      state.result = action.payload as IUnsafeObject;
      state.user = null;
    });

    // login-out action
    builder.addCase(authSignout.pending, (state) => {
      state.isLoading = true;
    });
    builder.addCase(authSignout.fulfilled, (state, action) => {
      state.isLoading = false;
      state.result = { ...action.payload, redirectTo: '/signin' };
      state.user = null;
    });
    builder.addCase(authSignout.rejected, (state, action) => {
      state.isLoading = false;
      state.result = action.payload as IUnsafeObject;
      if (state.result.statusCode === 401) {
        state.user = null;
      }
    });

    // send forgot password email action
    builder.addCase(authSendForgotPasswordEmail.pending, (state) => {
      state.isLoading = true;
    });
    builder.addCase(authSendForgotPasswordEmail.fulfilled, (state, action) => {
      state.isLoading = false;
      state.result = { ...action.payload, redirectTo: '' };
    });
    builder.addCase(authSendForgotPasswordEmail.rejected, (state, action) => {
      state.isLoading = false;
      state.result = action.payload as IUnsafeObject;
    });
  },
});

const authState = (state: TAppState) => state.authSlice;
export const authLoadingSelector = createSelector(
  (state: TAppState) => state.authSlice,
  (auth) => auth.isLoading,
);
export const userSelector = createSelector(authState, (auth) => auth.user);
export const authResultSelector = createSelector(
  authState,
  (auth) => auth.result,
);
export const authUserSelector = createSelector(authState, (auth) => {
  let currentUser = auth.user || FirebaseClient.auth.currentUser;
  if (currentUser) {
    return null;
  }

  FirebaseClient.auth.onAuthStateChanged(async (user) => {
    console.log('stateUser', user);
    if (user) {
      currentUser = { ...currentUser, ...user };
      setAuthTokenToCookie(await user.getIdToken());
      AuthSlice.actions.updateUser(user);
    } else {
      AuthSlice.actions.updateUser(null);
    }
  });

  return currentUser;
});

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

export const authAction = AuthSlice.actions;
export const AuthReducer = AuthSlice.reducer;
