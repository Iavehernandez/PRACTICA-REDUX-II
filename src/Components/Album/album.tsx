import React, { Fragment } from "react";
import useFetchSongs from "../../Hooks/useFetchSongs";
import { Link } from "react-router-dom";
import { AlbumImage } from "./styles";
import { ContenedorAlbum } from "./styles";

type AlbumProps = {
        artist: string;
        onAdd: any; // función opcional que no recibe parámetros y no devuelve nada
      };



const Album: React.FC<AlbumProps>  = ({artist, onAdd}) => {

        const {albums, loading, error} = useFetchSongs(artist);       

        const renderLoading = () => <p>Cargando Canciones</p>
        const renderError = () => <p>Error al cargar la página</p>

        const renderAlbum = () => (<section>
         {

        albums.map((album) =>{
                const {strAlbumThumb, strAlbum, strArtist, idAlbum} = album;


                return (
                
                        <div key ={idAlbum} >
                                <ContenedorAlbum>
                                <AlbumImage src={strAlbumThumb} className="img-album"/>
                                <p className="texto-album">{strAlbum} - {strArtist}</p>
                              {onAdd && <button onClick={() => onAdd(album)} className="boton-agregar">Agregar a la Biblioteca</button>}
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