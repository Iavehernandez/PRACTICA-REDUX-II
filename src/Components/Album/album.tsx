import React, { Fragment } from "react";

import { Link } from "react-router-dom";
import { AlbumImage } from "./styles";
import { ContenedorAlbum } from "./styles";
import { useDispatch, useSelector } from "react-redux";
import { addSong } from "../../Redux/slices/librarySlices";

const Album = () => {

        const dispatch = useDispatch<any>();

        const {results, loading, error} = useSelector((state: any) => state.search);       

        const renderLoading = () => <p>Cargando Canciones</p>
        const renderError = () => <p>{error}</p>


              

        const renderAlbum = () => (<section>
        
        
         {

        results.map((album: any) =>{
                const {strAlbumThumb, strAlbum, strArtist, idAlbum} = album;


                return (
                
                        <div key ={idAlbum} >
                                <ContenedorAlbum>
                                <AlbumImage src={strAlbumThumb} className="img-album"/>
                                <p className="texto-album">{strAlbum} - {strArtist}</p>
                            <button onClick={() => dispatch(addSong(album))} className="boton-agregar">Agregar a la Biblioteca</button>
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