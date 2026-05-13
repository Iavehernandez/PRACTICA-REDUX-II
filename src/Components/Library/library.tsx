import React from "react";
import { ContenedorAlbum, ContenedorDerecho, ImageAlbum, RemoveButton } from "./styles";
import { useDispatch, useSelector } from "react-redux";
import { removeSong } from "../../Redux/accions";


type Album = {
    strAlbumThumb: string,
    strAlbum: string,
    strArtist: string,
    idAlbum: string 
}


type LibraryProps = {
    albums: Album [];
  };

const Library: React.FC<LibraryProps> = ({}) =>  {
const dispatch = useDispatch();

const songs = useSelector((state: any) => state.songs.songs);

const handleSongRemove = (id: string ) =>{
    dispatch(removeSong(id))
}
 return (
    <ContenedorDerecho>
        <h2>Biblioteca</h2>
       {songs.length === 0 ? (
        <p>No hay albumes en la biblioteca</p>
       ): (
        songs.map((song: any) => (
            <ContenedorAlbum key={song.id}>
                 <ImageAlbum src={song.thumb} alt={song.title} />
                 <p>{song.title} - {song.artist}</p>
                 <RemoveButton onClick={() => handleSongRemove(song.id)}>Eliminar</RemoveButton>
            </ContenedorAlbum>
        ))
       )}
    </ContenedorDerecho>
 )
}

export default Library;