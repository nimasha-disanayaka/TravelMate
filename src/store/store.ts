
import { configureStore } from '@reduxjs/toolkit';

import favouritesReducer from '../features/favourites/favouritesSlice';
import notesReducer from '../features/notes/notesSlice';

import { countriesApi } from '../services/countriesApi';

export const store = configureStore({

  reducer: {
    favourites: favouritesReducer,

    notes: notesReducer,

    [countriesApi.reducerPath]: countriesApi.reducer,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      countriesApi.middleware
    ),

});

export type RootState =
  ReturnType<typeof store.getState>;

export type AppDispatch =
  typeof store.dispatch;
