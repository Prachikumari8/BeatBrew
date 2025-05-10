
import { Layout } from "@/components/layout/Layout";
import { hindiSongs } from "@/data/songs";
import { SongRow } from "@/components/music/SongRow";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Library = () => {
  return (
    <Layout>
      <div className="space-y-6">
        <h1 className="text-3xl font-bold mb-6">Your Library</h1>
        
        <Tabs defaultValue="songs">
          <TabsList className="w-full md:w-auto">
            <TabsTrigger value="songs">Songs</TabsTrigger>
            <TabsTrigger value="playlists">Playlists</TabsTrigger>
            <TabsTrigger value="artists">Artists</TabsTrigger>
          </TabsList>
          
          <TabsContent value="songs" className="mt-6 space-y-4">
            <div className="space-y-1 rounded-md overflow-hidden bg-card">
              {hindiSongs.map((song, index) => (
                <SongRow key={song.id} song={song} index={index} />
              ))}
            </div>
          </TabsContent>
          
          <TabsContent value="playlists" className="mt-6 space-y-4">
            <div className="flex flex-col gap-2">
              <div className="p-3 hover:bg-muted/40 rounded-md transition-colors cursor-pointer">
                <h3 className="font-medium">Arijit Singh Hits</h3>
                <p className="text-sm text-muted-foreground">8 songs</p>
              </div>
              
              <div className="p-3 hover:bg-muted/40 rounded-md transition-colors cursor-pointer">
                <h3 className="font-medium">Bollywood Romantic</h3>
                <p className="text-sm text-muted-foreground">5 songs</p>
              </div>
              
              <div className="p-3 hover:bg-muted/40 rounded-md transition-colors cursor-pointer">
                <h3 className="font-medium">Latest Hindi Hits</h3>
                <p className="text-sm text-muted-foreground">5 songs</p>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="artists" className="mt-6 space-y-4">
            <div className="flex flex-col gap-2">
              <div className="p-3 hover:bg-muted/40 rounded-md transition-colors cursor-pointer">
                <h3 className="font-medium">Arijit Singh</h3>
                <p className="text-sm text-muted-foreground">7 songs</p>
              </div>
              
              <div className="p-3 hover:bg-muted/40 rounded-md transition-colors cursor-pointer">
                <h3 className="font-medium">Alka Yagnik</h3>
                <p className="text-sm text-muted-foreground">1 songs</p>
              </div>
              
              <div className="p-3 hover:bg-muted/40 rounded-md transition-colors cursor-pointer">
                <h3 className="font-medium">Sachet Tandon</h3>
                <p className="text-sm text-muted-foreground">1 songs</p>
              </div>
              
              <div className="p-3 hover:bg-muted/40 rounded-md transition-colors cursor-pointer">
                <h3 className="font-medium">Tulsi Kumar</h3>
                <p className="text-sm text-muted-foreground">1 songs</p>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
};

export default Library;
