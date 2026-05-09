import { useParams } from "react-router-dom"
import { useEffect, useState } from "react";
import axios from "axios";
import React from "react";
import { AlbumCanciones, AlbumInfo, AlbumTitle, DetailImage, ListaCanciones } from "./styles";

type Album = {
    idAlbum: string;
    strAlbum: string;
    strArtist: string;
    intYearReleased: string;
    strAlbumThumb: string;
    strDescriptionEN: string;
  };
  
  type Track = {
    strTrack: string;
    strArtist: string;
    strAlbum: string;
    idTrack: number;
  };


const AlbumDetail = () => {

    const {id} = useParams();
    const [album, setAlbum] = useState<Album | null> (null);
    const [loading, setLoading] =  useState(false);
    const [tracks, setTracks] = useState<Track[]>([])
    const [error, setError] = useState<string | null>(null)
    const urlDetailAlbum =  `https://www.theaudiodb.com/api/v1/json/2/album.php?m=${id}`;
    const urlDetailsSongs = `https://www.theaudiodb.com/api/v1/json/2/track.php?m=${id}`;

    useEffect(() => {
        const FetchData = async () => {
          
            try {
                setLoading(true);
                setError(null);
                const responseAlbum = await axios.get(urlDetailAlbum);

                if (responseAlbum.data.album){
                    setAlbum(responseAlbum.data.album[0])
                } else {
                    setAlbum(null)
                    return;
                }

                const responseDetailSongs =  await axios.get(urlDetailsSongs);

                if(responseDetailSongs.data.track){
                   setTracks(responseDetailSongs.data.track)
                } else{
                    setTracks([]);
                }

            } catch {
                setError("Hubo un problema al cargar los datos");
            } finally {
                setLoading(false);
            }
        }
        FetchData();

        console.log("ID recibido:", id);
    }, [id]);


  if (loading) return <p>Cargando...</p>;
  if (error) return <p>{error}</p>;
  if (!album) return <p>No hay datos</p>;

    return (
        <div>

          <AlbumTitle destacado={true}>{album.strAlbum}</AlbumTitle>
          <AlbumInfo>Artista: {album.strArtist}</AlbumInfo>
          <AlbumInfo>Año: {album.intYearReleased}</AlbumInfo>
          <DetailImage src={album.strAlbumThumb} alt={album.strAlbum} />
          <p>{album.strDescriptionEN}</p>
    
          <AlbumCanciones>Canciones</AlbumCanciones>
          <ul>
            {tracks.map((track) => (
              <ListaCanciones key={track.idTrack}>
                {track.strTrack} - {track.strArtist}
              </ListaCanciones>
            ))}
          </ul>
        </div>
      );    
}

export default AlbumDetail;