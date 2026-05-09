import 'styled-components'

declare module 'styled-components' {
  export interface DefaultTheme {
    colors: {
      colorBoton: string
      colorAlbum: string
      background: string
    }

    fonts: {
      primary: string
    }
  }
}

declare module "*.png" {
  const value: string;
  export default value;
}

declare module "*.jpg" {
  const value: string;
  export default value;
}

declare module "*.svg" {
  const value: string;
  export default value;
}