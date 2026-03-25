import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX } from 'lucide-react';

const TRACKS = [
  { id: 1, title: 'Neon Dreams (AI Gen)', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
  { id: 2, title: 'Cybernetic Pulse (AI Gen)', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3' },
  { id: 3, title: 'Synthwave Odyssey (AI Gen)', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3' },
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  useEffect(() => {
    if (isPlaying && audioRef.current) {
      audioRef.current.play().catch(e => console.error("Audio playback failed:", e));
    }
  }, [currentTrackIndex, isPlaying]);

  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current?.pause();
    } else {
      audioRef.current?.play().catch(e => console.error("Audio playback failed:", e));
    }
    setIsPlaying(!isPlaying);
  };

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
  };

  const currentTrack = TRACKS[currentTrackIndex];

  return (
    <div className="bg-gray-900/80 backdrop-blur-md border border-fuchsia-500/30 rounded-2xl p-6 shadow-[0_0_30px_rgba(217,70,239,0.15)] w-full max-w-md mx-auto">
      <div className="flex flex-col items-center gap-4">
        <div className="text-center">
          <h3 className="text-fuchsia-400 font-bold text-lg tracking-wider uppercase drop-shadow-[0_0_8px_rgba(217,70,239,0.8)]">Now Playing</h3>
          <p className="text-cyan-300 text-sm mt-1 animate-pulse">{currentTrack.title}</p>
        </div>

        <audio 
          ref={audioRef} 
          src={currentTrack.url} 
          onEnded={nextTrack}
        />

        <div className="flex items-center gap-6 mt-2">
          <button onClick={prevTrack} className="text-gray-400 hover:text-cyan-400 transition-colors">
            <SkipBack size={24} />
          </button>
          
          <button 
            onClick={togglePlay} 
            className="w-14 h-14 flex items-center justify-center bg-fuchsia-600 hover:bg-fuchsia-500 text-white rounded-full shadow-[0_0_15px_rgba(217,70,239,0.6)] transition-all transform hover:scale-105"
          >
            {isPlaying ? <Pause size={28} /> : <Play size={28} className="ml-1" />}
          </button>
          
          <button onClick={nextTrack} className="text-gray-400 hover:text-cyan-400 transition-colors">
            <SkipForward size={24} />
          </button>
        </div>

        <div className="flex items-center gap-3 w-full mt-4 px-4">
          <button onClick={() => setIsMuted(!isMuted)} className="text-gray-400 hover:text-fuchsia-400">
            {isMuted || volume === 0 ? <VolumeX size={18} /> : <Volume2 size={18} />}
          </button>
          <input 
            type="range" 
            min="0" 
            max="1" 
            step="0.01" 
            value={isMuted ? 0 : volume}
            onChange={(e) => {
              setVolume(parseFloat(e.target.value));
              if (isMuted) setIsMuted(false);
            }}
            className="w-full h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-cyan-400"
          />
        </div>
      </div>
    </div>
  );
}
