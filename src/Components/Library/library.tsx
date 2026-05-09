import React from "react";
import { ContenedorAlbum, ContenedorDerecho, ImageAlbum } from "./styles";


type Album = {
    strAlbumThumb: string,
    strAlbum: string,
    strArtist: string,
    idAlbum: number
}


type LibraryProps = {
    albums: Album [];
  };

const Library: React.FC<LibraryProps> = ({albums}) =>  {
 return (
    <ContenedorDerecho>
        <h2>Biblioteca</h2>
       {albums.length === 0 ? (
        <p>No hay albumes en la biblioteca</p>
       ): (
        albums.map((album) => (
            <ContenedorAlbum key={album.idAlbum}>
                 <ImageAlbum src={album.strAlbumThumb} alt={album.strAlbum} />
                 <p>{album.strAlbum} - {album.strArtist}</p>
            </ContenedorAlbum>
        ))
       )}
    </ContenedorDerecho>
 )
}

export default Library;