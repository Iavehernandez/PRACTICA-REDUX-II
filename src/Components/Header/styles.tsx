import styled from "styled-components";


const HeaderStyle = styled.header`
    background-color: ${props => props.theme.colors.background};
    display: flex;
    justify-content: center;
    align-items: center;
    color: white;
    padding: 20px;
    box-sizing: border-box;

    input{
        width: 500px;
        padding: 15px;
        border-radius: 10px;
        border: none;
        outline-style: white;
        display: flex;
        background-color: #242424;
        color: white;
        font-weight: 500;
    }

`



export{
    HeaderStyle,
}