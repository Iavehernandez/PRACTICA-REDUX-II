import React from "react";
import { HeaderStyle } from "./styles";


type headerProps = {
onSearch: (artist: string) => void
}
const Header: React.FC<headerProps> = ({onSearch}) => {
        return (
            <HeaderStyle>
              
               <nav>
                <form action="#" className="search-form">
                    <input className="search" type="search" placeholder="What do you want to play?" onChange={(e) => onSearch(e.target.value)}></input>
                </form> 
               </nav>
            
            </HeaderStyle>
        )
    };

export default Header;