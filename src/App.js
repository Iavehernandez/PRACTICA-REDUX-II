import React, { useEffect, useState } from "react";
import Header from "./Components/Header/header";
import SearchResults from "./Components/Results/results ";
import { Route, Routes } from "react-router-dom";
import Library from "./Components/Library/library";
import AlbumDetail from "./Components/Detalles /albumDetail";
import { ThemeProvider } from "styled-components";
import Theme from "./Theme";
import GlobalStyles from "./Theme/globalStyle";
import ContenedorPrincipal from "./styles";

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
    <ThemeProvider theme={Theme}>
      <GlobalStyles></GlobalStyles>
    <div className="App">
          <Header onSearch={setArtist}></Header> 

        <ContenedorPrincipal>
          <Routes>

          <Route path="/" element={<SearchResults artist={artist} onAdd={addToLibrary}/>} />
          <Route path="/song/:id" element={<AlbumDetail />}/>
 
           </Routes>

          <Library albums={library}></Library>
      </ContenedorPrincipal>  
    </div>
    </ThemeProvider>
  );
};

export default App;
