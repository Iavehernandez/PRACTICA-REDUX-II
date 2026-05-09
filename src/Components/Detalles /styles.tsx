import styled from "styled-components";

interface AlbumTitleProps {
    destacado?: boolean; // prop opcional
  }

const AlbumTitle = styled.h2<AlbumTitleProps>`
    font-size: 1.8rem;
  font-weight: bold;
  color: ${(props) => (props.destacado ? "#1DB954" : "#FFFFFF")};
  margin: 20px;
  justify-content: center;
  display: flex;
`
const AlbumCanciones = styled.h3`
  color: #FFFFFF;
  margin: 20px;
  justify-content: center;
  display: flex;
`
const AlbumInfo = styled.p`
        font-size: 1rem;
        color: #B3B3B3;
        margin-bottom: 15px;
        justify-content: center;
        display: flex;
        margin-top: 30px;

`

const DetailImage = styled.img`
    width: 250px;
    border-radius: 10px;
    display: flex;
    justify-content: center;
    margin: 30px auto;
    box-shadow: 0 4px 12px rgba(0,0,0,0.6);
    
`
const  ListaCanciones = styled.div`
         color: #FFFFFF;
        margin: 5px 0;
        transition: all 0.3s ease;
        padding: 5px;
        border-radius: 4px;
        display: flex;
        justify-content: center;

        &:hover{
            background-color: #282828;
            cursor: pointer;
            padding: 15px;
            border-radius: 10px;;
        }

`

export{
    AlbumTitle,
    DetailImage,
    ListaCanciones,
    AlbumInfo,
    AlbumCanciones,
}