import React, { useEffect, useState } from 'react';
import { useMusicStore, musicStore } from '../../utils/musicStore';

export default function Player() {
  const { isPlaying, currentTrack } = useMusicStore();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying && currentTrack) {
      interval = setInterval(() => {
        setProgress((p) => {
          if (p >= 100) {
            musicStore.togglePlay();
            return 0;
          }
          return p + (100 / currentTrack.duration); // Approximate progress
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, currentTrack]);

  if (!currentTrack) {
    return (
      <div className="h-24 bg-zinc-900 border-t border-zinc-800 flex items-center justify-center text-zinc-500">
        Select a track to start listening
      </div>
    );
  }

  return (
    <div className="h-24 bg-zinc-900 border-t border-zinc-800 flex items-center px-6 justify-between text-white relative z-50">
      
      {/* Track Info */}
      <div className="flex items-center w-1/3">
        <img 
          src={currentTrack.cover} 
          alt={currentTrack.title} 
          className="w-14 h-14 rounded shadow-lg bg-zinc-800"
        />
        <div className="ml-4">
          <h4 className="text-sm font-semibold">{currentTrack.title}</h4>
          <p className="text-xs text-zinc-400">{currentTrack.artist}</p>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-col items-center w-1/3">
        <div className="flex items-center space-x-6 mb-2">
          <button 
            className="text-zinc-400 hover:text-white transition"
            onClick={() => console.log('Prev')}
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M6 6h2v12H6zm3.5 6l8.5 6V6z"/></svg>
          </button>
          
          <button 
            className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-black hover:scale-105 transition"
            onClick={() => musicStore.togglePlay()}
          >
            {isPlaying ? (
               <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
            ) : (
               <svg className="w-5 h-5 ml-0.5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
            )}
          </button>

          <button 
            className="text-zinc-400 hover:text-white transition"
            onClick={() => musicStore.nextTrack()}
          >
             <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z"/></svg>
          </button>
        </div>
        
        {/* Progress Bar */}
        <div className="w-full max-w-md flex items-center space-x-2 text-xs text-zinc-400">
           <span>{Math.floor((progress / 100) * currentTrack.duration / 60)}:{(Math.floor((progress / 100) * currentTrack.duration) % 60).toString().padStart(2, '0')}</span>
           <div className="flex-1 h-1 bg-zinc-700 rounded-full overflow-hidden">
             <div 
               className="h-full bg-white rounded-full transition-all duration-1000 ease-linear" 
               style={{ width: `${progress}%` }}
             />
           </div>
           <span>{Math.floor(currentTrack.duration / 60)}:{(currentTrack.duration % 60).toString().padStart(2, '0')}</span>
        </div>
      </div>

      {/* Volume / Extras */}
      <div className="w-1/3 flex justify-end">
        <div className="w-24 h-1 bg-zinc-700 rounded-full overflow-hidden">
            <div className="w-3/4 h-full bg-zinc-400"></div>
        </div>
      </div>

    </div>
  );
}
