
import favouritesReducer, {
  toggleFavourite,
  setFavourites,
} from '../src/features/favourites/favouritesSlice';

describe('Favourites Slice', () => {

  test('should return the initial state', () => {
    const state = favouritesReducer(
      undefined,
      { type: 'unknown' }
    );

    expect(state.countryIds).toEqual([]);
  });

  test('should add a country to favourites', () => {
    const state = favouritesReducer(
      undefined,
      toggleFavourite('LKA')
    );

    expect(state.countryIds).toContain('LKA');
  });

  test('should remove an existing favourite country', () => {
    const initialState = {
      countryIds: ['LKA', 'IND'],
    };

    const state = favouritesReducer(
      initialState,
      toggleFavourite('LKA')
    );

    expect(state.countryIds).toEqual(['IND']);
  });

  test('should restore saved favourite countries', () => {
    const state = favouritesReducer(
      undefined,
      setFavourites(['LKA', 'JPN', 'AUS'])
    );

    expect(state.countryIds).toEqual([
      'LKA',
      'JPN',
      'AUS',
    ]);
  });

});
