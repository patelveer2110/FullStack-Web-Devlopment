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