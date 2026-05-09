import { createGlobalStyle } from "styled-components";
import reset from "styled-reset";

const GlobalStyles = createGlobalStyle`
    ${reset}

    body, header {
        font-family: ${props => props.theme.fonts.base};
    }
    * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }
    body{
        background-color: ${props => props.theme.colors.background}
    }
    button{
        cursor: pointer
    }
    
`

export default GlobalStyles