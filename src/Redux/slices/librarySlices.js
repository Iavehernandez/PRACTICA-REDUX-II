import { createSlice } from "@reduxjs/toolkit";

const librarySlice = createSlice({

        name: 'library',
        initialState:{
            albums: []
        },
        
        // Los actions se crean automaticamente
        reducers: {
            addSong: (state, action) =>{
                const exists = state.albums.find(
                    album => album.idAlbum === action.payload.idAlbum
                );
                if(!exists){
                    state.albums.push(action.payload);
                }
            },
            removeSong: (state, action ) => {
                state.albums = state.albums.filter(
                    album => album.idAlbum !== action.payload
                );
            }

        },
          
})

export const {addSong, removeSong} = librarySlice.actions;

const {reducer: libraryReducer} =librarySlice

export default libraryReducer;