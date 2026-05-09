import React from 'react';
import Album from "../Album/album";
import { ContenedorIzquierdo } from './styles';




type SearchResultsProps = {
    artist: string;
    onAdd: (album: any) => void;
  };

const SearchResults: React.FC<SearchResultsProps> = ({artist, onAdd}) =>{
    return(
        <ContenedorIzquierdo>
            <h2>Resultados de Busqueda</h2>
            <Album artist={artist} onAdd={onAdd}></Album>
        </ContenedorIzquierdo>
    )
}

export default SearchResults;