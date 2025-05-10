
import { featuredPlaylists, hindiSongs } from "@/data/songs";
import { SongRow } from "@/components/music/SongRow";
import { PlaylistCard } from "@/components/music/PlaylistCard";
import { Layout } from "@/components/layout/Layout";

const Index = () => {
  const recentSongs = hindiSongs.slice(0, 5);

  return (
    <Layout>
      <div className="space-y-8">
        <section>
          <h2 className="text-3xl font-bold mb-6">Welcome to SongStream</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {featuredPlaylists.map((playlist) => (
              <PlaylistCard key={playlist.id} playlist={playlist} />
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">Recent Hits</h2>
          <div className="space-y-1 rounded-md overflow-hidden bg-card">
            {recentSongs.map((song, index) => (
              <SongRow key={song.id} song={song} index={index} />
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">Trending Hindi Songs</h2>
          <div className="space-y-1 rounded-md overflow-hidden bg-card">
            {hindiSongs.slice(5, 10).map((song, index) => (
              <SongRow key={song.id} song={song} index={index} />
            ))}
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Index;
