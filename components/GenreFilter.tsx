import { FormEvent } from 'react'

interface GenreFilterProps {
    genreList: string;
    setGenreList: (value:string) => void;
}

const GenreFilter = ({genreList, setGenreList}: GenreFilterProps) => {
  return (
    <div className="flex gap-5 justify-center py-5">
        <button className="border-1 font-bold text-white bg-fuchsia-700 border-white rounded-xl pt-1 pb-1 pl-5 pr-5" onClick={() => setGenreList("All")}>All</button>

        <button className="border-1 font-bold text-white bg-fuchsia-700 border-white rounded-xl pt-1 pb-1 pl-5 pr-5" onClick={() => setGenreList("Alternative Rock")}>Alternative Rock</button>

        <button className="border-1 font-bold text-white bg-fuchsia-700 border-white rounded-xl pt-1 pb-1 pl-5 pr-5" onClick={() => setGenreList("Hip-Hop")}>Hip Hop</button>

        <button className="border-1 font-bold text-white bg-fuchsia-700 border-white rounded-xl pt-1 pb-1 pl-5 pr-5" onClick={() => setGenreList("Rock")}>Rock</button>

        <button className="border-1 font-bold text-white bg-fuchsia-700 border-white rounded-xl pt-1 pb-1 pl-5 pr-5" onClick={() => setGenreList("Game Soundtrack")}>Game Soundtrack</button>

    </div>
  )
}

export default GenreFilter
