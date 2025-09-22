"use client";

import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { useState, useEffect } from "react";

interface MovieType {
  id: number;
  title: string;
  backdrop_path: string;
  poster_path: string;
  overview: string;
}

const IMAGE_BASE_URL = process.env.NEXT_PUBLIC_IMAGE_PATH || "https://image.tmdb.org/t/p/original";

export default function Home() {
  const [movies, setMovies] = useState<MovieType[]>([]);
  const [featuredMovie, setFeaturedMovie] = useState<MovieType | null>(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function fetchMovies() {
      try {
        const res = await fetch(
          `https://api.themoviedb.org/3/movie/top_rated?api_key=4664c7e17d52b28460597d6fe91646cd`
        );
        const data = await res.json();
        setMovies(data.results);
        setFeaturedMovie(data.results[0]);
      } catch (error) {
        console.error("Failed to fetch movies", error);
      }
    }
    fetchMovies();
  }, []);

  const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-black text-white min-h-screen">
      <Header search={search} setSearch={setSearch} />

      <div className="h-20"></div>

      {featuredMovie && !search && (
        <div
          className="relative w-full h-[500px] bg-cover bg-center mt-16"
          style={{
            backgroundImage: `url(${IMAGE_BASE_URL}${featuredMovie.backdrop_path})`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent p-8 flex flex-col justify-end">
            <h1 className="text-5xl font-bold mb-4">{featuredMovie.title}</h1>
            <p className="text-lg max-w-xl">{featuredMovie.overview}</p>
            <div className="mt-4"></div>
            <Link href={`/movie/${featuredMovie.id}`}>
              <button className="bg-red-600 text-white px-6 py-2 rounded-lg text-lg font-semibold hover:bg-red-700">
                Тоглуул
              </button>
            </Link>
          </div>
        </div>
      )}

      {filteredMovies.length > 0 ? (
        <>
          <h2 className="text-3xl font-bold mb-6">Үзэлт ихтэй кино</h2>
          <div className="flex overflow-x-auto space-x-8 w-full">
            {filteredMovies.map((movie) => (
              <Link key={movie.id} href={`/movie/${movie.id}`}>
                <div className="flex-shrink-0 cursor-pointer transform hover:scale-105 transition duration-300 w-44">
                  <img
                    src={`${IMAGE_BASE_URL}${movie.poster_path}`}
                    alt={movie.title}
                    className="rounded-lg w-full h-80 object-cover"
                  />
                  <h3 className="text-lg font-semibold mt-2">{movie.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </>
      ) : (
        <h2 className="text-3xl font-bold mt-8 text-center">Кино байсангүй</h2>
      )}
      <Footer />
    </div>
  );
}
