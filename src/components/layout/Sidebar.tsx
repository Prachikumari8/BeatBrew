
import { useNavigate } from "react-router-dom";
import {
  Sidebar as SidebarComponent,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { BookMarked, Home, Library, MessageSquare, Search, User } from "lucide-react";
import { SidebarHeader } from "./SidebarHeader";
import { Badge } from "@/components/ui/badge";

export const Sidebar = () => {
  const navigate = useNavigate();
  
  const playlistItems = [
    { title: "Arijit Singh Hits", path: "/playlist/1" },
    { title: "Bollywood Romantic", path: "/playlist/2" },
    { title: "Latest Hindi Hits", path: "/playlist/3" },
    { title: "Workout Mix", path: "/playlist/4" },
    { title: "Peaceful Melodies", path: "/playlist/5" },
  ];
  
  return (
    <SidebarComponent>
      <SidebarContent>
        <SidebarHeader />
        
        <SidebarGroup className="mt-4">
          <SidebarGroupLabel className="px-4">Your Playlists</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {playlistItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    onClick={() => navigate(item.path)}
                    className="w-full flex items-center gap-3 py-2.5 px-4 rounded-lg hover:bg-sidebar-accent"
                  >
                    <BookMarked className="w-4 h-4 text-sidebar-primary" />
                    <span className="truncate flex-1">{item.title}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        
        <SidebarGroup className="mt-8 px-4">
          <div className="mt-auto space-y-2">
            <div className="bg-sidebar-accent/50 p-4 rounded-lg border border-sidebar-border">
              <h4 className="font-medium mb-2 text-sm">Premium Account</h4>
              <p className="text-xs text-sidebar-foreground/70 mb-3">Upgrade for ad-free music and exclusive features</p>
              <Badge variant="outline" className="bg-sidebar-primary text-sidebar-primary-foreground border-none px-3 py-1">
                Upgrade Now
              </Badge>
            </div>
          </div>
        </SidebarGroup>
      </SidebarContent>
    </SidebarComponent>
  );
};
