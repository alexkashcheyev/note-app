import { configureStore } from '@reduxjs/toolkit';
import { authApi } from './authApi';
import { notesApi } from './notesApi';
import authReducer, { logout } from './authSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    [authApi.reducerPath]: authApi.reducer,
    [notesApi.reducerPath]: notesApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      .concat(authApi.middleware, notesApi.middleware)
      .concat((store) => (next) => (action) => {
        if (logout.match(action)) {
          store.dispatch(notesApi.util.resetApiState());
        }
        return next(action);
      }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;