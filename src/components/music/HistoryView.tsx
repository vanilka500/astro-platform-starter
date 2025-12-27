import React from 'react';
import { useMusicStore } from '../../utils/musicStore';
import TrackList from './TrackList';

export default function HistoryView() {
  const { history } = useMusicStore();

  if (history.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-zinc-500">
        <svg className="w-16 h-16 mb-4 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <p>No listening history yet.</p>
        <p className="text-sm">Start playing some music!</p>
      </div>
    );
  }

  return (
    <TrackList tracks={history} title="Recently Played" />
  );
}
