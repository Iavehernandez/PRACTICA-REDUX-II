import React from "react";

type headerProps = {
onSearch: (artist: string) => void
}
const Header: React.FC<headerProps> = ({onSearch}) => {
        return (
            <header>
              
               <nav>
                <form action="#" className="search-form">
                        <h1>Canciones </h1>
                    <input className="search" type="search" placeholder="What do you want to play?" onChange={(e) => onSearch(e.target.value)}></input>
                </form> 
               </nav>
            
            </header>
        )
    };

export default Header;