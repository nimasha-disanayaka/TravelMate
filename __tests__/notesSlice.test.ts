
import notesReducer, {
  saveNote,
  savePhoto,
  removeNote,
  removePhoto,
  setMemories,
} from '../src/features/notes/notesSlice';

describe('Notes Slice', () => {

  test('should save a personal note', () => {
    const state = notesReducer(
      undefined,
      saveNote({
        countryId: 'LKA',
        note: 'Visit Ella and explore the mountains.',
      })
    );

    expect(state.memories.LKA.note).toBe(
      'Visit Ella and explore the mountains.'
    );

    expect(state.memories.LKA.photoUri).toBeNull();
  });

  test('should update an existing personal note', () => {
    const initialState = {
      memories: {
        LKA: {
          note: 'Visit Ella',
          photoUri: null,
        },
      },
    };

    const state = notesReducer(
      initialState,
      saveNote({
        countryId: 'LKA',
        note: 'Visit Ella and Kandy',
      })
    );

    expect(state.memories.LKA.note).toBe(
      'Visit Ella and Kandy'
    );
  });

  test('should remove a note without removing its photo', () => {
    const initialState = {
      memories: {
        LKA: {
          note: 'My travel memories',
          photoUri: 'file:///travelmate/photo.jpg',
        },
      },
    };

    const state = notesReducer(
      initialState,
      removeNote('LKA')
    );

    expect(state.memories.LKA.note).toBe('');

    expect(state.memories.LKA.photoUri).toBe(
      'file:///travelmate/photo.jpg'
    );
  });

  test('should save a country photo', () => {
    const state = notesReducer(
      undefined,
      savePhoto({
        countryId: 'LKA',
        photoUri: 'file:///travelmate/photo.jpg',
      })
    );

    expect(state.memories.LKA.photoUri).toBe(
      'file:///travelmate/photo.jpg'
    );
  });

  test('should remove a photo without removing its note', () => {
    const initialState = {
      memories: {
        LKA: {
          note: 'Visit Sri Lanka',
          photoUri: 'file:///travelmate/photo.jpg',
        },
      },
    };

    const state = notesReducer(
      initialState,
      removePhoto('LKA')
    );

    expect(state.memories.LKA.photoUri).toBeNull();

    expect(state.memories.LKA.note).toBe(
      'Visit Sri Lanka'
    );
  });

  test('should restore saved country memories', () => {
    const savedMemories = {
      LKA: {
        note: 'My Sri Lanka trip',
        photoUri: 'file:///travelmate/photo.jpg',
      },
      JPN: {
        note: 'Visit Tokyo',
        photoUri: null,
      },
    };

    const state = notesReducer(
      undefined,
      setMemories(savedMemories)
    );

    expect(state.memories).toEqual(savedMemories);
  });

});
