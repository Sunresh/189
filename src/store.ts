import { createSlice, configureStore } from "@reduxjs/toolkit";

const initialState: any = {
  data: {},
};

const appSlice = createSlice({
  name: "appslice",
  initialState,
  reducers: {
    setField(state, action) {
      const { key, value } = action.payload;
      state.data[key] = value;
    },
    getField(state, action) {
      const key = action.payload;
      return state.data[key];
    },
  },
});

export const store = configureStore({
  reducer: { appname: appSlice.reducer },
});

export const { setField, getField } = appSlice.actions;

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default appSlice.reducer;
