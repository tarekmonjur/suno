'use client';

import {
  combineReducers,
  configureStore,
  ThunkDispatch,
} from '@reduxjs/toolkit';
import { persistReducer, persistStore } from 'redux-persist';
import type { TypedUseSelectorHook } from 'react-redux';
import { useDispatch, useSelector } from 'react-redux';
import storage from './storage';
import {
  AuthSlice,
  AuthReducer,
  SongSlice,
  ContextSlice,
  PlaylistSlice,
  TrackSlice,
  SubscriptionSlice,
  ProfileSlice,
  FollowSlice,
  PrivacySlice,
} from './slices';

const rootPersistConfig = {
  key: 'root',
  storage,
  blacklist: [
    AuthSlice.name,
    ContextSlice.name,
    TrackSlice.name,
    SongSlice.reducerPath,
    PlaylistSlice.reducerPath,
    SubscriptionSlice.reducerPath,
    ProfileSlice.reducerPath,
    FollowSlice.reducerPath,
    PrivacySlice.reducerPath,
  ],
  whiteList: [],
};

const authPersistConfig = {
  key: 'auth',
  storage,
  whitelist: ['user'],
};

const contextPersistConfig = {
  key: 'context',
  storage,
  whitelist: ['songs'],
};

const rootReducer = combineReducers({
  [AuthSlice.name]: persistReducer(authPersistConfig, AuthReducer),
  [ContextSlice.name]: persistReducer(
    contextPersistConfig,
    ContextSlice.reducer,
  ),
  [TrackSlice.name]: TrackSlice.reducer,
  [SongSlice.reducerPath]: SongSlice.reducer,
  [PlaylistSlice.reducerPath]: PlaylistSlice.reducer,
  [SubscriptionSlice.reducerPath]: SubscriptionSlice.reducer,
  [ProfileSlice.reducerPath]: ProfileSlice.reducer,
  [FollowSlice.reducerPath]: FollowSlice.reducer,
  [PrivacySlice.reducerPath]: PrivacySlice.reducer,
});

const persistedReducer = persistReducer(rootPersistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware: (options: any) => any) =>
    getDefaultMiddleware({ serializableCheck: false }).concat([
      SongSlice.middleware,
      PlaylistSlice.middleware,
      SubscriptionSlice.middleware,
      ProfileSlice.middleware,
      FollowSlice.middleware,
      PrivacySlice.middleware,
    ]),
  devTools: process.env.NODE_ENV === 'development' ? true : false,
});

export const persistedStore = persistStore(store);

// Infer the `RootState` and `AppDispatch` types from the store itself
export type TAppState = ReturnType<typeof store.getState>;
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type TAppDispatch = typeof store.dispatch;
export type TAppThunkDispatch = ThunkDispatch<TAppState, any, any>;
export const useAppDispatch = () => useDispatch<TAppThunkDispatch>();
export const useAppSelector: TypedUseSelectorHook<TAppState> = useSelector;
