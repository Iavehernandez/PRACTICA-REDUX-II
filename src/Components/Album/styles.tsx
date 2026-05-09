import styled from "styled-components";

const AlbumImage = styled.img `
    width: 100px;
    height: auto;
    border-radius: 10px;
    margin: 20px;
`

const Titulo = styled.h2`
    display: flex;
    justify-content: center;
    align-content: center;
    align-items: center;

`

const ContenedorAlbum = styled.div`
    background-color: ${props => props.theme.colors.colorAlbum} ;
    width: 100%; 
    height: 200px;
    transition: all .25s linear;
    margin-top: 15px;
    border-radius: 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 10px;
    transition: all .25 linear;

    p{
        padding: 10px;
        width: 200px;
    }

button{
    padding: 7px;
    width: 150px;
    background-color: ${props => props.theme.colors.colorBoton};
    border: none;
    border-radius: 10px;
    color: white;
    font-weight: 500;
}

.link-detalles{
    text-decoration: none;
    color: white;
    padding: 10px;
}
  
  &:hover{
    transform: scale(1.03)
  }
`

export{
    AlbumImage,
    Titulo,
    ContenedorAlbum
}