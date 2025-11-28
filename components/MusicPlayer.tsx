import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, Music, Minus, Maximize2 } from 'lucide-react';
import { SONG_URL, SONG_METADATA } from '../constants';

const MusicPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [progress, setProgress] = useState(0);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(e => console.error("Playback failed", e));
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      setProgress((current / duration) * 100);
    }
  };

  useEffect(() => {
    if(audioRef.current) {
      audioRef.current.volume = 0.5;
    }
  }, []);

  return (
    <div className={`fixed z-40 transition-all duration-500 ease-in-out border border-teal-500/30 bg-terminal-dark/90 backdrop-blur-sm shadow-[0_0_15px_rgba(45,212,191,0.2)] 
      ${isMinimized 
        ? 'bottom-4 right-4 w-12 h-12 rounded-full flex items-center justify-center cursor-pointer hover:scale-110' 
        : 'bottom-4 right-4 w-72 rounded-lg p-4'
      }`}>
      
      <audio 
        ref={audioRef} 
        src={SONG_URL} 
        onTimeUpdate={handleTimeUpdate}
        onEnded={() => setIsPlaying(false)}
        loop
      />

      {isMinimized ? (
        <button onClick={() => setIsMinimized(false)} className="text-teal-400 animate-pulse">
          <Music size={24} />
        </button>
      ) : (
        <div className="flex flex-col gap-3">
          <div className="flex justify-between items-start">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 overflow-hidden rounded border border-teal-500/50 relative">
                <img 
                  src={SONG_METADATA.cover} 
                  alt="Cover" 
                  className={`w-full h-full object-cover ${isPlaying ? 'animate-spin-slow' : ''}`}
                />
                <div className="absolute inset-0 bg-teal-500/20 mix-blend-overlay"></div>
              </div>
              <div className="overflow-hidden">
                <p className="text-teal-400 font-bold text-sm truncate font-display tracking-wide">{SONG_METADATA.title}</p>
                <p className="text-teal-600 text-xs truncate font-mono">{SONG_METADATA.artist}</p>
              </div>
            </div>
            <button 
              onClick={() => setIsMinimized(true)} 
              className="text-teal-700 hover:text-teal-400 transition-colors"
            >
              <Minus size={16} />
            </button>
          </div>

          {/* Progress Bar */}
          <div className="w-full h-1 bg-gray-800 rounded-full overflow-hidden">
            <div 
              className="h-full bg-teal-400 shadow-[0_0_10px_#2dd4bf]" 
              style={{ width: `${progress}%` }}
            ></div>
          </div>

          {/* Controls */}
          <div className="flex justify-center gap-4">
            <button 
              onClick={togglePlay} 
              className="w-8 h-8 flex items-center justify-center rounded-full border border-teal-500/50 text-teal-400 hover:bg-teal-500/10 hover:shadow-[0_0_10px_rgba(45,212,191,0.4)] transition-all"
            >
              {isPlaying ? <Pause size={16} /> : <Play size={16} className="ml-1" />}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MusicPlayer;
