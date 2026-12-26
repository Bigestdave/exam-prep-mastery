import { Link, useLocation } from "react-router-dom";
import { User, Settings, Megaphone } from "lucide-react";
import { Button } from "./ui/button";
import sovereignKey from "@/assets/sovereign-key.png";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { useAdmin } from "@/hooks/useAdmin";
import { useRole } from "@/hooks/useRole";
import { cn } from "@/lib/utils";

interface HeaderProps {
  isLoggedIn?: boolean;
  userName?: string;
}

export function Header({ isLoggedIn = false, userName }: HeaderProps) {
  const { isAdmin } = useAdmin();
  const { isAmbassador } = useRole();
  const location = useLocation();
  
  const initials = userName
    ? userName
        .split(" ")
        .filter(Boolean)
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "U";

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur-xl">
      <div className="container flex h-16 items-center justify-between md:h-[76px]">
        <Link to={isLoggedIn ? "/dashboard" : "/"} className="flex shrink-0 items-center gap-2.5" aria-label="LCU Prep home">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent/10">
            <img src={sovereignKey} alt="" className="h-6 w-6 object-contain" />
          </div>
          <span className="font-display text-xl font-semibold tracking-tight text-foreground md:text-2xl">LCU Prep</span>
        </Link>

        {isLoggedIn ? (
          <div className="flex items-center gap-2 md:gap-4">
            <nav aria-label="Main navigation" className="hidden items-center gap-1 rounded-full border border-border/70 bg-card/80 p-1 md:flex">
              <Link
                to="/dashboard"
                aria-current={location.pathname === "/dashboard" || location.pathname.startsWith("/course/") ? "page" : undefined}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                  location.pathname === "/dashboard" || location.pathname.startsWith("/course/")
                    ? "bg-secondary text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                Courses
              </Link>
              <Link
                to="/library"
                aria-current={location.pathname === "/library" ? "page" : undefined}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                  location.pathname === "/library"
                    ? "bg-secondary text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                My library
              </Link>
            </nav>
            
            {isAmbassador && (
              <Link to="/ambassador" className="hidden items-center gap-2 rounded-full px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground sm:flex">
                <Megaphone className="h-4 w-4" />
                Ambassador
              </Link>
            )}
            {isAdmin && (
              <Link to="/admin" className="hidden items-center gap-2 rounded-full px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground sm:flex">
                <Settings className="h-4 w-4" />
                Admin
              </Link>
            )}
            <Link to="/profile" aria-label={`Profile${userName ? `: ${userName}` : ""}`} className="flex items-center gap-2 rounded-full border border-border/70 bg-card py-1 pl-1 pr-3 transition-colors hover:bg-secondary">
              <Avatar className="h-8 w-8">
                <AvatarFallback className="bg-primary/10 text-xs font-semibold text-primary">
                  {initials}
                </AvatarFallback>
              </Avatar>
              <span className="hidden text-sm font-medium text-foreground sm:inline">{userName?.split(" ")[0] || "Account"}</span>
            </Link>
          </div>
        ) : (
          <div className="flex items-center gap-2 sm:gap-4">
            <Link to="/login" className="rounded-full px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground sm:px-2">
              Sign in
            </Link>
            <Button asChild size="sm" className="hidden px-4 sm:inline-flex sm:px-5">
              <Link to="/signup">Create account</Link>
            </Button>
          </div>
        )}
      </div>
    </header>
  );
}
