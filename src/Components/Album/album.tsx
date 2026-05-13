import React, { Fragment } from "react";
import useFetchSongs from "../../Hooks/useFetchSongs";
import { Link } from "react-router-dom";
import { AlbumImage } from "./styles";
import { ContenedorAlbum } from "./styles";
import { useDispatch } from "react-redux";
import { addSong } from "../../Redux/accions";

type AlbumProps = {
        artist: string;
        onAdd: any; // función opcional que no recibe parámetros y no devuelve nada
      };



const Album: React.FC<AlbumProps>  = ({artist}) => {

        const dispatch = useDispatch();

        const {albums, loading, error} = useFetchSongs(artist);       

        const renderLoading = () => <p>Cargando Canciones</p>
        const renderError = () => <p>Error al cargar la página</p>


        interface AlbumType {
                idAlbum: string;
                strAlbum: string;
                strArtist: string;
                strAlbumThumb: string;
              }
              

        


        const handleSubmit = (album: AlbumType) =>{
                dispatch(addSong({
                        id: album.idAlbum,
                        title: album.strAlbum,
                        artist: album.strArtist,
                        thumb: album.strAlbumThumb
                        
                }));
        }

        const renderAlbum = () => (<section>
        
        
         {

        albums.map((album) =>{
                const {strAlbumThumb, strAlbum, strArtist, idAlbum} = album;


                return (
                
                        <div key ={idAlbum} >
                                <ContenedorAlbum>
                                <AlbumImage src={strAlbumThumb} className="img-album"/>
                                <p className="texto-album">{strAlbum} - {strArtist}</p>
                            <button onClick={() => handleSubmit(album)} className="boton-agregar">Agregar a la Biblioteca</button>
                              <Link to={`/song/${album.idAlbum}`} className="link-detalles">Ver detalles</Link>
                              </ContenedorAlbum>
                        </div>
                );
                })}

        </section>)


                //Aqui va  a ir la condicional del buscador 

        const renderContent = () => {
                if (loading) return renderLoading();
                if (error) return renderError();
                return renderAlbum();
        }

        return (
                <Fragment>
                        {renderContent()}
                </Fragment>
        )
   
  
       
};

export default Album;