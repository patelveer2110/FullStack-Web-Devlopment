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