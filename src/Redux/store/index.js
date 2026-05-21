import { configureStore } from "@reduxjs/toolkit";
import libraryReducer from "../slices/librarySlices";
import searchReducer from "../slices/searchSlices";



const store = configureStore({
    reducer: {
        library: libraryReducer,
        search: searchReducer
    },
});

export default store