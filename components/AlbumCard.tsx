import React from 'react'
import Image from "next/image";

interface AlbumCardProps {
    id: string;
    name: string;
    artist: string;
    genre: string;
    releaseyear: string;
    image: string;
}

const AlbumCard = ({ id, name, artist, genre, releaseyear, image }: AlbumCardProps) => {
  return (
    <li className="text-white flex items-center gap-10 rounded-sm border border-zinc-200 px-4 py-3 bg-sky-600">{id}
        <div className="grid grid-cols-1 justify-center mb-3">
          <span className="font-bold text-2xl text-white">{name}</span>
          <span className="font-semibold text-white">{artist}</span>
          <span className="font-medium text-white">{genre}</span>
          <span className="font-medium text-white">{releaseyear}</span>
        </div>
        <Image
            src={image}
            alt={`${name}`}
            width={120}
            height={120}
            className="text-white rounded-sm ml-auto"
        />
        
    </li>
  )
}

export default AlbumCard
