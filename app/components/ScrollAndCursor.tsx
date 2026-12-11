'use client';
import React, { useEffect, useState } from 'react';

// Thin reading-progress bar at the top of the page.
export default function ScrollAndCursor() {
  const [scrollWidth, setScrollWidth] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) setScrollWidth((window.scrollY / totalScroll) * 100);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 h-[3px] bg-gradient-to-r from-amber-500 via-amber-400 to-violet-500 z-[100]"
      style={{ width: `${scrollWidth}%` }}
    />
  );
}
