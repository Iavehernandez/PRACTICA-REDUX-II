import React, { useState } from "react";
import { HeaderStyle } from "./styles";
import { useDispatch } from "react-redux";
import { fetchAlbums } from "../../Redux/slices/searchSlices";


const Header = () => {

    const [artist, setArtist] = useState('');
    const dispatch = useDispatch <any> ();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!artist.trim()) return;

        dispatch(fetchAlbums(artist as any ));
    }

        return (
            <HeaderStyle>
              
               <nav>
                <form action="#" className="search-form" onSubmit={handleSubmit}>
                    <input className="search" type="search" placeholder="What do you want to play?" value={artist} onChange={(e) => setArtist(e.target.value)}></input>
                </form> 
               </nav>
            
            </HeaderStyle>
        )
    };

export default Header;