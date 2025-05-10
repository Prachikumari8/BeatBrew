
import { Link } from "react-router-dom";
import { MessageCircle, LogIn, LogOut, User } from "lucide-react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { Sidebar } from "./Sidebar";
import { MusicPlayer } from "./MusicPlayer";
import { AudioProvider } from "@/context/AudioContext";
import { Button } from "@/components/ui/button";
import { 
  Popover,
  PopoverContent,
  PopoverTrigger
} from "@/components/ui/popover";
import { useNavigate } from "react-router-dom";
import { ThemeToggle } from "@/components/ThemeToggle";
import { supabase } from "@/lib/supabase";
import { useState, useEffect } from "react";
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout = ({ children }: LayoutProps) => {
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);
  
  useEffect(() => {
    // Check if user is logged in
    const checkUser = async () => {
      const { data } = await supabase.auth.getSession();
      setUser(data?.session?.user || null);
    };
    
    checkUser();
    
    // Subscribe to auth changes
    const { data: authListener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUser(session?.user || null);
      }
    );
    
    return () => {
      authListener?.subscription?.unsubscribe();
    };
  }, []);
  
  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/');
  };
  
  return (
    <AudioProvider>
      <SidebarProvider>
        <div className="music-container">
          <div className="flex w-full flex-1 overflow-hidden">
            <Sidebar />
            <div className="flex flex-col flex-1 overflow-hidden">
              <div className="relative flex items-center justify-between px-4 py-3 border-b border-border">
                <div className="flex items-center">
                  <SidebarTrigger />
                  <div className="ml-4 md:ml-6 text-xl font-semibold bg-gradient-to-r from-music-primary to-music-light bg-clip-text text-transparent">BeatBrew</div>
                </div>
                <div className="flex items-center gap-3">
                  <ThemeToggle />
                  
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="ghost" size="sm" className="rounded-full">
                        <MessageCircle className="h-5 w-5 text-primary" />
                        <span className="sr-only">Feedback</span>
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-80">
                      <div className="space-y-3">
                        <h4 className="font-medium text-lg">We value your feedback!</h4>
                        <p className="text-sm text-muted-foreground">
                          Help us improve BeatBrew by sharing your thoughts and suggestions.
                        </p>
                        <Button 
                          onClick={() => navigate('/feedback')} 
                          className="w-full"
                        >
                          Leave Feedback
                        </Button>
                      </div>
                    </PopoverContent>
                  </Popover>
                  
                  {user ? (
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button 
                          variant="outline"
                          className="bg-sidebar-accent hover:bg-sidebar-accent/80 gap-2"
                          size="sm"
                        >
                          <User className="h-4 w-4" />
                          <span className="hidden md:inline">{user.email?.split('@')[0]}</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>My Account</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={() => navigate('/profile')}>
                          <User className="mr-2 h-4 w-4" />
                          <span>Profile</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={handleLogout}>
                          <LogOut className="mr-2 h-4 w-4" />
                          <span>Logout</span>
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  ) : (
                    <Button 
                      onClick={() => navigate('/login')} 
                      variant="outline"
                      className="bg-sidebar-accent hover:bg-sidebar-accent/80 gap-2"
                      size="sm"
                    >
                      <LogIn className="h-4 w-4" />
                      <span>Login</span>
                    </Button>
                  )}
                </div>
              </div>
              <main className="main-content">
                {children}
              </main>
            </div>
          </div>
          <MusicPlayer />
        </div>
      </SidebarProvider>
    </AudioProvider>
  );
};
