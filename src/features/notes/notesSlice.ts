
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface CountryMemory {
  note: string;
  photoUri: string | null;
}

export interface NotesState {
  memories: Record<string, CountryMemory>;
}

const initialState: NotesState = {
  memories: {},
};

const notesSlice = createSlice({
  name: 'notes',
  initialState,

  reducers: {
    saveNote: (
      state,
      action: PayloadAction<{
        countryId: string;
        note: string;
      }>
    ) => {
      const { countryId, note } = action.payload;

      if (!state.memories[countryId]) {
        state.memories[countryId] = {
          note: '',
          photoUri: null,
        };
      }

      state.memories[countryId].note = note;
    },

    savePhoto: (
      state,
      action: PayloadAction<{
        countryId: string;
        photoUri: string;
      }>
    ) => {
      const { countryId, photoUri } = action.payload;

      if (!state.memories[countryId]) {
        state.memories[countryId] = {
          note: '',
          photoUri: null,
        };
      }

      state.memories[countryId].photoUri = photoUri;
    },

    removeNote: (
      state,
      action: PayloadAction<string>
    ) => {
      const countryId = action.payload;

      if (state.memories[countryId]) {
        state.memories[countryId].note = '';
      }
    },

    removePhoto: (
      state,
      action: PayloadAction<string>
    ) => {
      const countryId = action.payload;

      if (state.memories[countryId]) {
        state.memories[countryId].photoUri = null;
      }
    },

    setMemories: (
      state,
      action: PayloadAction<
        Record<string, CountryMemory>
      >
    ) => {
      state.memories = action.payload;
    },
  },
});

export const {
  saveNote,
  savePhoto,
  removeNote,
  removePhoto,
  setMemories,
} = notesSlice.actions;

export default notesSlice.reducer;
