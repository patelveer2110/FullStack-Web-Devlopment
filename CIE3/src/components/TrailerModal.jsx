import React, { useEffect, useState } from "react";
import ReactPlayer from "react-player/youtube";

export default function TrailerModal({ movie, onClose }) {
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    if (movie) {
        console.log(movie);
        
      setSearchQuery(`${movie.Title || movie.name} trailer`);
      console.log(searchQuery);
      
    }
  }, [movie]);

  useEffect(()=>{
    console.log(searchQuery);
    console.log(`https://www.youtube.com/results?search_query=${encodeURIComponent(
                searchQuery
              )}`) ;
    
  },[searchQuery])

  if (!movie) return null;

  return (
    <div
      className="fixed inset-0 bg-black/70 flex items-center justify-center z-50"
      onClick={onClose}
    >
      <div
        className="bg-black rounded-lg w-11/12 max-w-4xl p-4"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="mb-2 text-lg font-semibold">{movie.Title}</h3>
        {searchQuery ? (
          <div className="relative pt-[56.25%]">
            <ReactPlayer
              url={`https://www.youtube.com/results?search_query=${encodeURIComponent(
                searchQuery
              )}`}
              controls
              width="100%"
              height="100%"
              className="absolute top-0 left-0"
            />
          </div>
        ) : (
          <p>No trailer available.</p>
        )}
        <div className="text-right mt-2">
          <button className="px-3 py-1 bg-gray-700 rounded" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
