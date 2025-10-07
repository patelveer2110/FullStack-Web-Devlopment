import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function Banner({ fetchUrl }) {
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    async function fetchData() {
      const request = await axios.get(fetchUrl);
      // const results = request.data.results;
const results = request.data.Search;
setMovie(results[Math.floor(Math.random() * results.length)]);
    }
    fetchData();
  }, [fetchUrl]);

  function truncate(str, n) {
    return str?.length > n ? str.substr(0, n - 1) + '...' : str;
  }

  const backgroundImage = movie ? `https://image.tmdb.org/t/p/original${movie.backdrop_path || movie.poster_path}` : '';

  return (
    <header
      className="relative h-[60vh] min-h-[360px] flex items-end p-10 bg-cover bg-center"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div>
        <h1 className="text-4xl font-extrabold">{movie?.title || movie?.name || movie?.original_name}</h1>
        <p className="mt-2 max-w-xl text-gray-200">{truncate(movie?.overview, 250)}</p>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black" />
    </header>
  );
}


