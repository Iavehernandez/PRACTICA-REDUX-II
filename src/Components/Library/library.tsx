import React from "react";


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
    <div className="library">
        <h2>Biblioteca</h2>
       {albums.length === 0 ? (
        <p>No hay albumes en la biblioteca</p>
       ): (
        albums.map((album) => (
            <div key={album.idAlbum}>
                 <img src={album.strAlbumThumb} alt={album.strAlbum} />
                 <p>{album.strAlbum} - {album.strArtist}</p>
            </div>
        ))
       )}
    </div>
 )
}

export default Library;