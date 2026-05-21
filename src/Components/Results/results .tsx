import React from 'react';
import Album from "../Album/album";
import { ContenedorIzquierdo } from './styles';


const SearchResults = () =>{
    return(
        <ContenedorIzquierdo>
            <h2>Resultados de Busqueda</h2>
            <Album></Album>
        </ContenedorIzquierdo>
    )
}

export default SearchResults;