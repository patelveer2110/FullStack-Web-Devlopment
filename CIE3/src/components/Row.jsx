import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Row({ title, fetchUrl, isLargeRow = false, onPosterClick }) {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    async function fetchData() {
      try {
        const request = await axios.get(fetchUrl);
        const mvies = request.data.Search || [];
        setMovies(mvies);
        console.log("Raw OMDB data:", mvies); // ✅ Shows data immediately
      } catch (err) {
        console.error("Error fetching movies:", err);
      }
    }
    fetchData();
  }, [fetchUrl]);

  // Debug updated state
  useEffect(() => {
    console.log("Movies state updated:", movies);
  }, [movies]);

  return (
    <div className="ml-5 mt-6">
      <h2 className="mb-2 text-lg font-semibold text-red-600">{title}</h2>
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-gray-600 scrollbar-hidden">
        {movies.map((movie) => (
          <img
            key={movie.imdbID}
            className={`rounded transition-transform duration-200 cursor-pointer hover:scale-110 ${
              isLargeRow ? "w-48" : "w-36"
            }`}
            src={movie.Poster !== "N/A" ? movie.Poster : "/no-poster.png"}
            alt={movie.Title}
            onClick={() => onPosterClick(movie)}
          />
        ))}
      </div>
    </div>
  );
}
