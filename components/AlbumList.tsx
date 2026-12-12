"use client";

import { getAlbum } from "@/lib/album";
import {Album} from "@/types/album";
import  {useState} from "react";
import AlbumCard from "./AlbumCard";
import GenreFilter from "./GenreFilter";

const AlbumList = () => {
    
    const [genreList, setGenreList] = useState("All");

    const albumFilter = genreList === "All" ? getAlbum : getAlbum.filter((album) => album.genre === genreList)

  return (
    <div>
        <GenreFilter genreList={genreList} setGenreList={setGenreList} />

        <p className="text-white font-bold text-center py-5">All Albums Availible: {albumFilter.length}</p>

        <ul className="text-white space-y-2">
            {
                albumFilter.map((album) =>
                    <AlbumCard id={album.id} key={album.name} name={album.name} artist={album.artist} genre={album.genre} releaseyear={album.releaseyear} image={album.image}/>
                )
            }

        </ul>
    </div>
    
  )
}

export default AlbumList
function album(value: Album, index: number, array: Album[]): value is Album {
    throw new Error("Function not implemented.");
}

