import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface HeaderDataProviderState {
  url: string;
  platform: string;
}

const initialState: HeaderDataProviderState = {
  url: '',
  platform: '',
};

const headerDataProviderSlice = createSlice({
  name: 'HeaderDataProvider',
  initialState,
  reducers: {
    setUrl: (state, action: PayloadAction<string>) => {
      state.url = action.payload;
    },
    setPlatform: (state, action: PayloadAction<string>) => {
      state.platform = action.payload;
    },
    resetHeaderDataProvider: () => initialState,
  },
});

export const { setUrl, setPlatform, resetHeaderDataProvider } =
  headerDataProviderSlice.actions;
export default headerDataProviderSlice.reducer;
