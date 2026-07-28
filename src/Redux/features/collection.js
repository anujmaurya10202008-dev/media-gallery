import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  item: JSON.parse(localStorage.getItem("collection")) || [],
};

const collectionSlice = createSlice({
  name: "collection",
  initialState,
  reducers: {
    addToCollection: (state, action) => {
      const exist = state.item.find((state) => state.id === action.payload.id);
      if (!exist) {
        state.item.push(action.payload);
        localStorage.setItem("collection", JSON.stringify(state.item));
      }
    },
    removeFromCollection: (state, action) => {
      state.item = state.item.filter(
        (oneItem) => oneItem.id !== action.payload.id,
      );

      localStorage.setItem("collection", JSON.stringify(state.item));
    },
    clearCollection: (state) => {
      state.item = [];
      localStorage.removeItem("collection");
    },
  },
});

export const { addToCollection, removeFromCollection, clearCollection } =
  collectionSlice.actions;
export default collectionSlice.reducer;
