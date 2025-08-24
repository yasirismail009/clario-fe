import { configureStore } from '@reduxjs/toolkit';
import { persistStore, persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import themeReducer from './slices/themeSlice';
import metaReducer from './slices/metaSlice';
import authReducer from './slices/authSlice';

// Persist configuration for theme
const themePersistConfig = {
  key: 'theme',
  storage,
  whitelist: ['mode', 'colorScheme', 'customColors', 'preferences'], // Only persist these fields
};

// Create persisted theme reducer
const persistedThemeReducer = persistReducer(themePersistConfig, themeReducer);

// Configure store
export const store = configureStore({
  reducer: {
    theme: persistedThemeReducer,
    meta: metaReducer,
    auth: authReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
      },
    }),
});

// Create persistor
export const persistor = persistStore(store);
