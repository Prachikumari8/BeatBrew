
import { Song } from "../context/AudioContext";



// Hindi songs data with working audio sources
export const hindiSongs: Song[] = [
  {
    id: 1,
    title: "Tum Hi Ho",
    artist: "Arijit Singh",
    album: "Aashiqui 2",
    cover: "https://images.unsplash.com/photo-1470813740244-df37b8c1edcb?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=400",
    audioSrc: "https://ondbhjivtwojeddszuks.supabase.co/storage/v1/object/public/music-files//song4.mp3",
    duration: 261
  },
  {
    id: 2,
    title: "Agar Tum Saath Ho",
    artist: "Arijit Singh, Alka Yagnik",
    album: "Tamasha",
    cover: "https://images.unsplash.com/photo-1500673922987-e212871fec22?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=400",
    audioSrc: "https://ondbhjivtwojeddszuks.supabase.co/storage/v1/object/public/music-files//somg5.mp3",
    duration: 341
  },
  {
    id: 3,
    title: "Channa Mereya",
    artist: "Arijit Singh",
    album: "Ae Dil Hai Mushkil",
    cover: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=400",
    audioSrc: "https://ondbhjivtwojeddszuks.supabase.co/storage/v1/object/public/music-files//song6.mp3",
    duration: 289
  },
  {
    id: 4,
    title: "Ae Dil Hai Mushkil",
    artist: "Arijit Singh",
    album: "Ae Dil Hai Mushkil",
    cover: "https://images.unsplash.com/photo-1482938289607-e9573fc25ebb?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=400",
    audioSrc: "https://ondbhjivtwojeddszuks.supabase.co/storage/v1/object/public/music-files//song7.mp3",
    duration: 274
  },
  {
    id: 5,
    title: "Raabta",
    artist: "Arijit Singh",
    album: "Agent Vinod",
    cover: "https://images.unsplash.com/photo-1470813740244-df37b8c1edcb?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=400",
    audioSrc: "https://assets.mixkit.co/music/preview/mixkit-deep-urban-623.mp3",
    duration: 245
  },
  {
    id: 6,
    title: "Gerua",
    artist: "Arijit Singh, Antara Mitra",
    album: "Dilwale",
    cover: "https://images.unsplash.com/photo-1500673922987-e212871fec22?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=400",
    audioSrc: "https://assets.mixkit.co/music/preview/mixkit-reflections-764.mp3",
    duration: 329
  },
  {
    id: 7,
    title: "Kabira",
    artist: "Arijit Singh, Harshdeep Kaur",
    album: "Yeh Jawaani Hai Deewani",
    cover: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=400",
    audioSrc: "https://assets.mixkit.co/music/preview/mixkit-driving-ambition-32.mp3",
    duration: 251
  },
  {
    id: 8,
    title: "Kalank (Title Track)",
    artist: "Arijit Singh",
    album: "Kalank",
    cover: "https://images.unsplash.com/photo-1482938289607-e9573fc25ebb?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=400",
    audioSrc: "https://assets.mixkit.co/music/preview/mixkit-hollidays-690.mp3",
    duration: 311
  },
  {
    id: 9,
    title: "Bekhayali",
    artist: "Sachet Tandon",
    album: "Kabir Singh",
    cover: "https://images.unsplash.com/photo-1470813740244-df37b8c1edcb?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=400",
    audioSrc: "https://assets.mixkit.co/music/preview/mixkit-games-worldbeat-466.mp3",
    duration: 330
  },
  {
    id: 10,
    title: "Tera Ban Jaunga",
    artist: "Akhil Sachdeva, Tulsi Kumar",
    album: "Kabir Singh",
    cover: "https://images.unsplash.com/photo-1500673922987-e212871fec22?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=400",
    audioSrc: "https://assets.mixkit.co/music/preview/mixkit-groovy-lifestyle-140.mp3",
    duration: 200
  }
];

// Featured playlists
export interface Playlist {
  id: number;
  title: string;
  description: string;
  cover: string;
  songs: Song[];
}

export const featuredPlaylists: Playlist[] = [
  {
    id: 1,
    title: "Arijit Singh Hits",
    description: "Top songs by the voice of India",
    cover: "https://images.unsplash.com/photo-1470813740244-df37b8c1edcb?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=400",
    songs: hindiSongs.filter(song => song.artist.includes("Arijit Singh"))
  },
  {
    id: 2,
    title: "Bollywood Romantic",
    description: "Best romantic songs from Bollywood",
    cover: "https://images.unsplash.com/photo-1500673922987-e212871fec22?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=400",
    songs: hindiSongs.slice(0, 5)
  },
  {
    id: 3,
    title: "Latest Hindi Hits",
    description: "New and trending songs",
    cover: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=400",
    songs: hindiSongs.slice(5, 10)
  },
  {
    id: 4,
    title: "Workout Mix",
    description: "High energy songs for your workout",
    cover: "https://images.unsplash.com/photo-1482938289607-e9573fc25ebb?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=400",
    songs: [hindiSongs[3], hindiSongs[6], hindiSongs[8], hindiSongs[1], hindiSongs[4]]
  },
  {
    id: 5,
    title: "Peaceful Melodies",
    description: "Calm and relaxing songs",
    cover: "https://images.unsplash.com/photo-1470813740244-df37b8c1edcb?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=400",
    songs: [hindiSongs[0], hindiSongs[2], hindiSongs[5], hindiSongs[7], hindiSongs[9]]
  }
];

// Format time from seconds to MM:SS
export const formatTime = (seconds: number): string => {
  if (isNaN(seconds) || seconds < 0) return '0:00';
  
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
};
