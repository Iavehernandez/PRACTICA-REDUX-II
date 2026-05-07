import React,  {useState, useEffect} from "react";
import axios from "axios";

type Album = {
    strAlbumThumb: string,
    strAlbum: string,
    strArtist: string,  
    idAlbum: string
}


type FetchAlbumsState = {
    albums: Album[],
    loading: boolean,
    error: string | null,
}


const useFetchSongs = (artist: string) => {
    const [albumsState, setAlbumsState] =  useState<FetchAlbumsState>({albums: [], loading: false, error: null});
    useEffect (() =>{
        if (!artist.trim()) return;
        const fetchSongs = async () =>{ 

            setAlbumsState({albums: [], loading: true, error: null}) 
          
            try{
              
                const response = await axios.get(
                      `https://www.theaudiodb.com/api/v1/json/2/searchalbum.php?s=${encodeURIComponent(artist)}`    
                  );
                  
                setAlbumsState({albums: response.data.album || [], error: null, loading: false})
            } catch (error) {
                console.log(error);
                setAlbumsState({albums: [], loading: false, error: "Error al cargar la API"})
            }
    }
    fetchSongs();
    }, [artist]);
    return albumsState;
}

export default useFetchSongs;