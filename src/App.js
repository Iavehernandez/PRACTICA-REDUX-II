import React, { useEffect, useState } from "react";
import "./App.css";
import Header from "./Components/Header/header";
import SearchResults from "./Components/Results/results ";
import { Route, Routes } from "react-router-dom";
import Library from "./Components/Library/library";
import AlbumDetail from "./Components/Detalles /albumDetail";

const App = () => {

  const [artist, setArtist] = useState("");
  const [library, setLibrary] = useState([]);

  const addToLibrary = (album) => {
    setLibrary((prevLibrary) => [...prevLibrary,album])
  }


  useEffect(() => {
    console.log("La Biblioteca esta fiuncionando correctamente", library);
  }, [library]);


  return (
    <div className="App">
          <Header onSearch={setArtist}></Header> 

          <div className="contenedor-principal">
      <Routes>

          <Route path="/" element={<SearchResults artist={artist} onAdd={addToLibrary}/>} />
          <Route path="/song/:id" element={<AlbumDetail />}/>
 
      </Routes>

      <Library albums={library}></Library>
      </div>  
      
    </div>
  );
};

export default App;
