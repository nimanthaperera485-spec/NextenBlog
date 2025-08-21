import { configureStore, combineReducers } from '@reduxjs/toolkit';
import {
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from 'redux-persist';

import storage from 'redux-persist/lib/storage'
import authSlice from './authSlice';
import themeSlice from './themeSlice';
import blogSlice from './blogSlice'

// 1. Combine reducers
const rootReducer = combineReducers({
  auth: authSlice,
  theme: themeSlice,
   blog:blogSlice,
});

// 2. Set up persist config
const persistConfig = {
   key: 'root',
    version: 1,
    storage, 
 };

// 3. Create a persisted reducer
const persistedReducer = persistReducer(persistConfig, rootReducer);

// 4. Create the store with middleware adjustments
const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export default store;
