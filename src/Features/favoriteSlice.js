import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    items: [],
};


export const favoritesSlice = createSlice({
    name: 'favorites',
    initialState,
    reducers: {

        addFavorite: (state, action) => {
            const movie = action.payload;
            const existingMovie = state.items.find(item => item.id === movie.id);
            if (!existingMovie) {
                state.items.push(movie);
            }
        },
        removeFavorite: (state, action) => {
            const movieId = action.payload;
            state.items = state.items.filter(item => item.id !== movieId);
        },
    },
});
export const { addFavorite, removeFavorite } = favoritesSlice.actions;
export default favoritesSlice.reducer;