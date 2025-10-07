# Netflix-style Streaming Clone (React + Tailwind + TMDB + Firebase)

This repository is updated to use **Tailwind CSS** for styling instead of raw CSS.

---

## Repo structure (same as before)

```
netflix-clone/
├── README.md
├── package.json
├── .env.example
├── tailwind.config.js
├── postcss.config.js
├── public/
│   └── index.html
├── src/
│   ├── index.js
│   ├── App.jsx
│   ├── index.css
│   ├── firebase.js
│   ├── requests.js
│   └── components/
│       ├── Navbar.jsx
│       ├── Banner.jsx
│       ├── Row.jsx
│       └── TrailerModal.jsx
├── firebase.json
└── .firebaserc
```

---

## 1) package.json (dependencies include Tailwind)

```json
{
  "name": "netflix-clone",
  "version": "1.0.0",
  "private": true,
  "dependencies": {
    "axios": "^1.4.0",
    "react": "18.2.0",
    "react-dom": "18.2.0",
    "react-player": "^2.11.0",
    "react-scripts": "5.0.1"
  },
  "devDependencies": {
    "autoprefixer": "^10.4.16",
    "postcss": "^8.4.27",
    "tailwindcss": "^3.3.3"
  },
  "scripts": {
    "start": "react-scripts start",
    "build": "react-scripts build",
    "test": "react-scripts test",
    "eject": "react-scripts eject"
  }
}
```

---

## 2) tailwind.config.js

```javascript
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {},
  },
  plugins: [],
};
```

---

## 3) postcss.config.js

```javascript
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
```

---

## 4) src/index.css (Tailwind base styles)

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

body {
  @apply bg-black text-white;
}
```

---

## 5) src/components/Navbar.jsx

```javascript
import React, { useEffect, useState } from 'react';

export default function Navbar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) setShow(true);
      else setShow(false);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={`fixed top-0 w-full flex items-center px-6 h-14 z-50 transition-colors ${show ? 'bg-black/80' : ''}`}>
      <div className="font-extrabold text-xl text-red-600">NETFLIX</div>
      <div className="flex gap-4 ml-6 text-sm">
        <div>Home</div>
        <div>TV Shows</div>
        <div>Movies</div>
        <div>My List</div>
      </div>
      <div className="ml-auto">
        <img src="https://www.gravatar.com/avatar/?d=mp" alt="profile" className="w-8 rounded" />
      </div>
    </div>
  );
}
```

---

## 6) src/components/Banner.jsx

```javascript
import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function Banner({ fetchUrl }) {
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    async function fetchData() {
      const request = await axios.get(fetchUrl);
      const results = request.data.results;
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
```

---

## 7) src/components/Row.jsx

```javascript
import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function Row({ title, fetchUrl, isLargeRow = false, onPosterClick }) {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    async function fetchData() {
      const request = await axios.get(fetchUrl);
      setMovies(request.data.results || []);
    }
    fetchData();
  }, [fetchUrl]);

  const base = 'https://image.tmdb.org/t/p/w500';

  return (
    <div className="ml-5 mt-6">
      <h2 className="mb-2 text-lg font-semibold">{title}</h2>
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-gray-600">
        {movies.map((movie) => (
          <img
            key={movie.id}
            className={`rounded transition-transform duration-200 cursor-pointer hover:scale-110 ${isLargeRow ? 'w-48' : 'w-36'}`}
            src={`${base}${isLargeRow ? movie.poster_path : movie.backdrop_path || movie.poster_path}`}
            alt={movie.name}
            onClick={() => onPosterClick(movie)}
          />
        ))}
      </div>
    </div>
  );
}
```

---

## 8) src/components/TrailerModal.jsx

```javascript
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import ReactPlayer from 'react-player/youtube';

const TMDB_BASE = 'https://api.themoviedb.org/3';
const API_KEY = process.env.REACT_APP_TMDB_API_KEY;

export default function TrailerModal({ movie, onClose }) {
  const [videoKey, setVideoKey] = useState(null);

  useEffect(() => {
    if (!movie) return;
    async function fetchVideo() {
      try {
        const type = movie.media_type === 'tv' || movie.first_air_date ? 'tv' : 'movie';
        const url = `${TMDB_BASE}/${type}/${movie.id}/videos?api_key=${API_KEY}&language=en-US`;
        const res = await axios.get(url);
        const vids = res.data.results;
        const yt = vids.find((v) => v.site === 'YouTube' && v.type === 'Trailer') || vids[0];
        if (yt) setVideoKey(yt.key);
      } catch (err) {
        console.error('Failed to fetch video', err);
      }
    }
    fetchVideo();
  }, [movie]);

  if (!movie) return null;

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50" onClick={onClose}>
      <div className="bg-black rounded-lg w-11/12 max-w-4xl p-4" onClick={(e) => e.stopPropagation()}>
        <h3 className="mb-2 text-lg font-semibold">{movie.title || movie.name}</h3>
        {videoKey ? (
          <div className="relative pt-[56.25%]">
            <ReactPlayer
              url={`https://www.youtube.com/watch?v=${videoKey}`}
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
          <button className="px-3 py-1 bg-gray-700 rounded" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
}
```

---

## 9) src/App.jsx (unchanged logic)

```javascript
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Banner from './components/Banner';
import Row from './components/Row';
import TrailerModal from './components/TrailerModal';
import requests from './requests';

export default function App() {
  const [selected, setSelected] = useState(null);

  return (
    <div className="bg-black min-h-screen">
      <Navbar />
      <Banner fetchUrl={requests.fetchTrending} />
      <main className="pt-6 pb-20">
        <Row title="Trending Now" fetchUrl={requests.fetchTrending} onPosterClick={setSelected} />
        <Row title="Netflix Originals" fetchUrl={requests.fetchNetflixOriginals} isLargeRow onPosterClick={setSelected} />
        <Row title="Top Rated" fetchUrl={requests.fetchTopRated} onPosterClick={setSelected} />
        <Row title="Action Movies" fetchUrl={requests.fetchActionMovies} onPosterClick={setSelected} />
        <Row title="Comedy Movies" fetchUrl={requests.fetchComedyMovies} onPosterClick={setSelected} />
        <Row title="Horror Movies" fetchUrl={requests.fetchHorrorMovies} onPosterClick={setSelected} />
        <Row title="Romance" fetchUrl={requests.fetchRomanceMovies} onPosterClick={setSelected} />
        <Row title="Documentaries" fetchUrl={requests.fetchDocumentaries} onPosterClick={setSelected} />
      </main>
      {selected && <TrailerModal movie={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}
```

---

## What Changed
- Removed manual CSS.
- Added TailwindCSS setup (`tailwind.config.js`, `postcss.config.js`).
- Used Tailwind utility classes for Navbar, Banner, Rows, Modal.
- Cleaner and responsive design.

---

Now you can run:
```bash
npm install
npm start
```

Do you also want me to **add Framer Motion animations** (for row scrolling and modal pop-in) using Tailwind + animation? That would make it closer to Netflix feel.
