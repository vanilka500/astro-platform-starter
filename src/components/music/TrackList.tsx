import React from 'react';
import { musicStore, type Track, useMusicStore } from '../../utils/musicStore';

interface TrackListProps {
  tracks: Track[];
  title: string;
}

export default function TrackList({ tracks, title }: TrackListProps) {
  const { currentTrack, isPlaying } = useMusicStore();

  return (
    <div className="w-full">
      <h2 className="text-2xl font-bold mb-6 text-white">{title}</h2>
      <div className="flex flex-col space-y-2">
        {tracks.map((track, index) => {
          const isCurrent = currentTrack?.id === track.id;
          
          return (
            <div 
              key={track.id}
              onClick={() => musicStore.playTrack(track)}
              className={`group flex items-center p-3 rounded-md transition cursor-pointer ${
                isCurrent ? 'bg-zinc-800' : 'hover:bg-zinc-800/50'
              }`}
            >
              <div className="w-8 text-center text-zinc-500 text-sm mr-4">
                {isCurrent && isPlaying ? (
                    <span className="animate-pulse text-green-500">♫</span>
                ) : (
                    <span className="group-hover:hidden">{index + 1}</span>
                )}
                <span className="hidden group-hover:block text-white">▶</span>
              </div>
              
              <img src={track.cover} alt="" className="w-10 h-10 rounded shadow mr-4 bg-zinc-700" />
              
              <div className="flex-1">
                <h3 className={`font-medium ${isCurrent ? 'text-green-500' : 'text-white'}`}>
                    {track.title}
                </h3>
                <p className="text-sm text-zinc-400">{track.artist}</p>
              </div>

              <div className="text-sm text-zinc-500 mr-8">
                {Math.floor(track.duration / 60)}:{(track.duration % 60).toString().padStart(2, '0')}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
