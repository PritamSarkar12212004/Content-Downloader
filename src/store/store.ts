import { configureStore } from '@reduxjs/toolkit';
import HeaderDataProvider from './slices/HeaderDataProvider';

export const store = configureStore({
  reducer: {
    headerDataProvider: HeaderDataProvider,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
