import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Home, BookOpen, User, Megaphone } from "lucide-react";
import { cn } from "@/lib/utils";
import { useRole } from "@/hooks/useRole";

interface NavItemProps {
  to: string;
  icon: React.ReactNode;
  label: string;
  isActive: boolean;
}

function NavItem({ to, icon, label, isActive }: NavItemProps) {
  return (
    <Link
      to={to}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "flex min-h-[60px] flex-1 flex-col items-center justify-center gap-1 rounded-2xl px-2 text-[11px] font-medium transition-colors",
        isActive ? "bg-primary/10 text-primary" : "text-muted-foreground hover:text-foreground"
      )}
    >
      {icon}
      <span className="leading-none">
        {label}
      </span>
    </Link>
  );
}

export function MobileBottomNav() {
  const location = useLocation();
  const currentPath = location.pathname;
  const { isAmbassador, isLoading: isRoleLoading } = useRole();

  // Cache ambassador status to prevent flicker
  const [cachedIsAmbassador, setCachedIsAmbassador] = useState(() => {
    try {
      return localStorage.getItem('is_ambassador') === 'true';
    } catch { return false; }
  });

  useEffect(() => {
    if (!isRoleLoading) {
      setCachedIsAmbassador(isAmbassador);
      try {
        localStorage.setItem('is_ambassador', String(isAmbassador));
      } catch {}
    }
  }, [isAmbassador, isRoleLoading]);

  // Hide on public/auth pages and quiz
  const hiddenPaths = ["/", "/login", "/signup", "/forgot-password", "/reset-password", "/admin", "/become-ambassador"];
  const isQuizRoute = currentPath.includes("/quiz");
  const isVipRoute = currentPath.startsWith("/vip/");
  const isCourseDetail = currentPath.startsWith("/course/");
  if (hiddenPaths.includes(currentPath) || isQuizRoute || isVipRoute || isCourseDetail) return null;

  const getActiveState = () => {
    if (currentPath === "/profile") return "account";
    if (currentPath === "/library") return "library";
    if (currentPath === "/ambassador") return "ambassador";
    if (currentPath === "/dashboard" || currentPath.startsWith("/course/")) return "home";
    return "home";
  };

  const activeState = getActiveState();
  const showAmbassador = isRoleLoading ? cachedIsAmbassador : isAmbassador;

  return (
    <div className="fixed inset-x-0 bottom-0 z-[9999] md:hidden pointer-events-auto">
      <nav aria-label="Primary navigation" className="flex items-center gap-1 border-t border-border/80 bg-card/95 px-3 pt-2 shadow-elevated backdrop-blur-xl pb-[max(0.5rem,env(safe-area-inset-bottom))]">
        
        <NavItem
          to="/dashboard"
          icon={<Home className={cn("w-6 h-6", activeState === "home" && "fill-current")} />}
          label="Home"
          isActive={activeState === "home"}
        />
        
        {showAmbassador && (
          <>
            <NavItem
              to="/ambassador"
              icon={<Megaphone className={cn("w-6 h-6", activeState === "ambassador" && "fill-current")} />}
              label="Upload"
              isActive={activeState === "ambassador"}
            />
          </>
        )}
        
        <NavItem
          to="/library"
          icon={<BookOpen className={cn("w-6 h-6", activeState === "library" && "fill-current")} />}
          label="Library"
          isActive={activeState === "library"}
        />
        
        <NavItem
          to="/profile"
          icon={<User className={cn("w-6 h-6", activeState === "account" && "fill-current")} />}
          label="Account"
          isActive={activeState === "account"}
        />

      </nav>
    </div>
  );
}
