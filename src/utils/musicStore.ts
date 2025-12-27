import { useSyncExternalStore } from 'react';

export interface Track {
  id: string;
  title: string;
  artist: string;
  cover: string;
  duration: number; // in seconds
  url?: string; // Optional audio URL
}

interface MusicState {
  isPlaying: boolean;
  currentTrack: Track | null;
  queue: Track[];
  history: Track[];
}

let state: MusicState = {
  isPlaying: false,
  currentTrack: null,
  queue: [],
  history: [],
};

const listeners = new Set<() => void>();

export const musicStore = {
  getState: () => state,
  
  setState: (newState: Partial<MusicState>) => {
    state = { ...state, ...newState };
    listeners.forEach((l) => l());
  },

  subscribe: (listener: () => void) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },

  playTrack: (track: Track) => {
    const { history, currentTrack } = state;
    const newHistory = currentTrack ? [currentTrack, ...history].slice(0, 50) : history;
    
    musicStore.setState({
      currentTrack: track,
      isPlaying: true,
      history: newHistory
    });
  },

  togglePlay: () => {
    musicStore.setState({ isPlaying: !state.isPlaying });
  },

  nextTrack: () => {
    // Simple mock next track logic: just replay same or random if queue empty
    // In a real app, pop from queue
    if (state.currentTrack) {
        // Just restart for now or pick random if we had a list
        // logic can be expanded
    }
  }
};

export function useMusicStore() {
  return useSyncExternalStore(musicStore.subscribe, musicStore.getState, musicStore.getState);
}

// Mock Data
export const MOCK_TRACKS: Track[] = [
  { id: '1', title: 'Cosmic Journey', artist: 'Star Walker', duration: 184, cover: 'https://placehold.co/60' },
  { id: '2', title: 'Night Breeze', artist: 'Luna Tide', duration: 210, cover: 'https://placehold.co/60' },
  { id: '3', title: 'Urban Jungle', artist: 'City Echoes', duration: 195, cover: 'https://placehold.co/60' },
  { id: '4', title: 'Neon Lights', artist: 'Cyber Punk', duration: 240, cover: 'https://placehold.co/60' },
  { id: '5', title: 'Ocean Waves', artist: 'Nature Sounds', duration: 300, cover: 'https://placehold.co/60' },
];
