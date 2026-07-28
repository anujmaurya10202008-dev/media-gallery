import { configureStore } from "@reduxjs/toolkit";
import searchSlice from "../Redux/features/search.js";
import collectionSlice from "./features/collection.js";

export const Store = configureStore({
  reducer: {
    search: searchSlice,
    collection: collectionSlice,
  },
});
