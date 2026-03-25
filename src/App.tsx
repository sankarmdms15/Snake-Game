/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-950 text-white font-sans overflow-hidden relative flex flex-col">
      {/* Neon background effects */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-fuchsia-600/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-cyan-600/10 blur-[120px] pointer-events-none" />
      
      <header className="w-full p-6 text-center relative z-10">
        <h1 className="text-4xl md:text-5xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500 drop-shadow-[0_0_15px_rgba(217,70,239,0.5)]">
          NEON SNAKE & BEATS
        </h1>
        <p className="text-gray-400 mt-2 font-mono text-sm tracking-widest">SYNTHWAVE EDITION</p>
      </header>

      <main className="flex-1 flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-16 p-6 relative z-10 w-full max-w-7xl mx-auto">
        <div className="w-full lg:w-1/2 flex justify-center lg:justify-end">
          <SnakeGame />
        </div>
        
        <div className="w-full lg:w-1/2 flex justify-center lg:justify-start">
          <MusicPlayer />
        </div>
      </main>
      
      <footer className="w-full p-4 text-center text-gray-600 font-mono text-xs relative z-10">
        &copy; {new Date().getFullYear()} NEON ARCADE
      </footer>
    </div>
  );
}
