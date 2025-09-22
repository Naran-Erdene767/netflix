"use client";

import React, { use, useEffect, useState } from "react";
import Link from "next/link";
import Header from "../../../../components/Header";
import Footer from "../../../../components/Footer";

interface MovieType {
  id: number;
  title: string;
  backdrop_path: string;
  poster_path: string;
  overview: string;
}

function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [movie, setMovie] = useState<MovieType | null>(null);
  const [showTrailer, setShowTrailer] = useState(false);
  const [search, setSearch] = useState("");

  useEffect(() => {
    if (id) {
      const fetchMovie = async () => {
        try {
          const res = await fetch(
            `https://api.themoviedb.org/3/movie/${id}?api_key=4664c7e17d52b28460597d6fe91646cd`
          );
          const data = await res.json();
          setMovie(data);
        } catch (error) {
          console.error(error);
        }
      };
      fetchMovie();
    }
  }, [id]);

  if (!movie) {
    return <div className="text-white p-8">Уншиж байна...</div>;
  }

  return (
    <div className="bg-black text-white min-h-screen">
      <Header search={search} setSearch={setSearch} />
      <div
        className="relative w-full h-[500px] bg-cover bg-center mt-16"
        style={{
          backgroundImage: `url(https://image.tmdb.org/t/p/original${movie.backdrop_path})`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent p-8 flex flex-col justify-end">
          <h1 className="text-5xl font-bold mb-4">{movie.title}</h1>
          <p className="text-lg max-w-xl">{movie.overview}</p>
          <div className="mt-4" />
          <Link href={`/movie/${movie.id}`}>
            <button
              onClick={() => setShowTrailer(true)}
              className="bg-red-600 text-white px-6 py-2 rounded-lg text-lg font-semibold hover:bg-red-700"
            >
              Үзэх
            </button>
          </Link>
        </div>
      </div>
      {showTrailer && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-center z-50">
          <div className="relative w-3/4 h-3/4">
            <iframe
              width={"100%"}
              height={"100%"}
              src={'https://www.youtube.com/embed/8Bkq6CLTO-s?si=gjNgZBjeyFh-HONb'}
              title={movie.title}
              allowFullScreen
              className="rounded-lg"
            ></iframe>

            <button
              onClick={() => setShowTrailer(false)}
              className="absolute top-2 right-2 bg-red-600 text-white px-4 py-2 rounded-full"
            >
              ✕
            </button>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}

export default Page;
