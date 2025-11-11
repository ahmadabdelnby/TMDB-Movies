import { configureStore } from "@reduxjs/toolkit";
import favoritesReducer from "../Features/favoriteSlice";


export const store = configureStore({
  reducer: {
    favorites: favoritesReducer,
  },
});