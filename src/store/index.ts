import { configureStore, combineReducers } from '@reduxjs/toolkit';
import atmReducer from './atmSlice';
import { localApi } from '../api/localApi';
import { persistStore, persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage';

const rootReducer = combineReducers({
  atm: atmReducer,
  [localApi.reducerPath]: localApi.reducer,
});

const persistConfig = {
  key: 'root',
  storage,
  whitelist: ['atm'],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) => getDefaultMiddleware({
    serializableCheck: false,
  }).concat(localApi.middleware),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
