
import { Heart, Home, Library, Search } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { SidebarMenuButton, SidebarGroupLabel } from "@/components/ui/sidebar";

export const SidebarHeader = () => {
  const navigate = useNavigate();

  return (
    <div className="p-4 space-y-6">
      <div className="flex items-center mb-6">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-music-primary to-music-light bg-clip-text text-transparent">BeatBrew</h1>
      </div>
      
      <div className="space-y-2">
        <SidebarGroupLabel>Menu</SidebarGroupLabel>
        <div className="space-y-1">
          <SidebarMenuButton 
            onClick={() => navigate('/')}
            className="w-full flex items-center gap-3 py-2.5 px-3 rounded-lg hover:bg-sidebar-accent"
            tooltip="Home"
          >
            <Home className="w-5 h-5 text-sidebar-primary" />
            <span>Home</span>
          </SidebarMenuButton>
          
          <SidebarMenuButton 
            onClick={() => navigate('/search')}
            className="w-full flex items-center gap-3 py-2.5 px-3 rounded-lg hover:bg-sidebar-accent"
            tooltip="Search"
          >
            <Search className="w-5 h-5 text-sidebar-primary" />
            <span>Search</span>
          </SidebarMenuButton>
          
          <SidebarMenuButton 
            onClick={() => navigate('/library')}
            className="w-full flex items-center gap-3 py-2.5 px-3 rounded-lg hover:bg-sidebar-accent"
            tooltip="Library"
          >
            <Library className="w-5 h-5 text-sidebar-primary" />
            <span>Your Library</span>
          </SidebarMenuButton>
          
          <SidebarMenuButton 
            onClick={() => navigate('/feedback')}
            className="w-full flex items-center gap-3 py-2.5 px-3 rounded-lg hover:bg-sidebar-accent"
            tooltip="Feedback"
          >
            <Heart className="w-5 h-5 text-sidebar-primary" />
            <span>Feedback</span>
          </SidebarMenuButton>
        </div>
      </div>
    </div>
  );
};
