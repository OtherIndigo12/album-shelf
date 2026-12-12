import Image from "next/image";
import AlbumList from "@/components/AlbumList";

export default function Home() {
  return (
    <main className="mx-auto max-w-2xl p-8"> 
      <h1 className="text-white mb-6 text-4xl font-bold text-center">Album List</h1>
      <AlbumList />
    </main>
  );
}
