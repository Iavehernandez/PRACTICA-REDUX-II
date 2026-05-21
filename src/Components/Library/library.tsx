import React from "react";
import { ContenedorAlbum, ContenedorDerecho, ImageAlbum, RemoveButton } from "./styles";
import { useDispatch, useSelector } from "react-redux";
import { removeSong } from "../../Redux/slices/librarySlices";



const Library = ({}) =>  {
const dispatch = useDispatch<any>();

const {albums} = useSelector((state: any) => state.library);
if (!albums) {
    return <p>No hay álbumes</p>;
}



 return (
    <ContenedorDerecho>
        <h2>Biblioteca</h2>
       {albums.length === 0 ? (
        <p>No hay albumes en la biblioteca</p>
       ): (
        albums.map((song: any) => (
            <ContenedorAlbum key={song.idAlbum}>
                 <ImageAlbum src={song.strAlbumThumb} alt={song.title} />
                 <p>{song.strAlbum} - {song.strArtist}</p>
                 <RemoveButton onClick={() => dispatch(removeSong(song.idAlbum))}>Eliminar</RemoveButton>
            </ContenedorAlbum>
        ))
       )}
    </ContenedorDerecho>
 )
}

export default Library;