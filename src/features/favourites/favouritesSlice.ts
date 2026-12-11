
import {
  createSlice,
  PayloadAction,
} from '@reduxjs/toolkit';

interface FavouritesState {
  countryIds: string[];
}

const initialState: FavouritesState = {
  countryIds: [],
};

const favouritesSlice = createSlice({
  name: 'favourites',

  initialState,

  reducers: {
    toggleFavourite: (
      state,
      action: PayloadAction<string>
    ) => {
      const countryId = action.payload;

      if (state.countryIds.includes(countryId)) {
        state.countryIds = state.countryIds.filter(
          (id) => id !== countryId
        );
      } else {
        state.countryIds.push(countryId);
      }
    },

    setFavourites: (
      state,
      action: PayloadAction<string[]>
    ) => {
      state.countryIds = action.payload;
    },
  },
});

export const {
  toggleFavourite,
  setFavourites,
} = favouritesSlice.actions;

export default favouritesSlice.reducer;
