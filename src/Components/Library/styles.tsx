import styled from "styled-components";

const ContenedorDerecho = styled.div`
  padding: 20px;
  border-radius: 8px;

  h2{
    display: flex;
    justify-content: center;
  }
  p{
    margin: 35px;
    display: flex;
    justify-content: center;
  }
`;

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

    &:hover{
      transform: scale(1.03);
    }
`;

const ImageAlbum = styled.img`
    width: 100px;
    margin: 20px;
    border-radius: 10px;
`

const RemoveButton = styled.button `
    padding: 5px;
    background-color: #999;
    color: #fff;
    border: none;
    border-radius: 5px;
    cursor: pointer;
`

export {
  ContenedorDerecho,
  ContenedorAlbum,
  ImageAlbum,
  RemoveButton
} 