import React from 'react';
import Album from "../Album/album";



type SearchResultsProps = {
    artist: string;
    onAdd: (album: any) => void;
  };

const SearchResults: React.FC<SearchResultsProps> = ({artist, onAdd}) =>{
    return(
        <div className="search-results">
            <h2>Resultados de Busqueda</h2>
            <Album artist={artist} onAdd={onAdd}></Album>
           
        </div>
    )
}

export default SearchResults;