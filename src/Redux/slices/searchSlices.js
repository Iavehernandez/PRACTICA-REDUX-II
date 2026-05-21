import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";


export const fetchAlbums = createAsyncThunk('album/fetchAlbums',

    async (artist, thunkApi) => {

        try {
            const response = await axios.get(`https://www.theaudiodb.com/api/v1/json/2/searchalbum.php?s=${encodeURIComponent(artist)}`)
            return response.data.album || [];
        } catch (error) {
            console.log(error)
            return thunkApi.rejectWithValue(
                'Error al cargar'
            )
        }   
})

const searchSlice = createSlice ({
        name: 'search',
        initialState: {
            results: [],
            loading: false,
            error: null,
        },
        reducers: {
            resetResults: (state) => {
                state.results = []
            }
        },
        extraReducers: builder => {
            builder
                .addCase(fetchAlbums.pending, (state, action) => {
                    console.log ("pending:", action)
                    state.loading = true;
                    state.error = null;
                })
                .addCase(fetchAlbums.fulfilled, (state, action) => {
                    console.log("fulfilled:", action);
                    state.results =  action.payload
                    state.loading = false;
                })
                .addCase(fetchAlbums.rejected, (state, action) => {
                    console.log("rejected:", action);
                    state.error = action.payload;
                })
        }
})


export const { resetResults } = searchSlice.actions;
const {reducer: searchReducer} = searchSlice

export default searchReducer;