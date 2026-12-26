import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { useAdmin } from "@/hooks/useAdmin";
import { useRole } from "@/hooks/useRole";

interface HeaderProps {
  isLoggedIn?: boolean;
  userName?: string;
}

export function Header({ isLoggedIn = false, userName }: HeaderProps) {
  const { isAdmin } = useAdmin();
  const { isAmbassador } = useRole();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const links = isLoggedIn ? [
    ["/dashboard", "Courses"], ["/library", "Library"], ["/quiz-hub", "Quizzes"],
    ...(isAmbassador ? [["/ambassador", "Ambassador"]] : []),
    ...(isAdmin ? [["/admin", "Admin"]] : []),
    ["/profile", "Account"],
  ] : [["/login", "Sign in"], ["/signup", "Get started"]];
  const nav = (mobile: boolean) => links.map(([to, label]) => (
    <Link key={to} to={to} onClick={() => setMenuOpen(false)}
      className={"app-nav-link" + (location.pathname === to ? " active" : "") + (!isLoggedIn && to === "/signup" ? " nav-cta" : "")}
      aria-current={location.pathname === to ? "page" : undefined}>
      {label === "Account" && !mobile ? (userName?.split(" ")[0] || "Account") : label}
    </Link>
  ));
  return (
    <header className="app-header">
      <div className="app-header-inner">
        <Link className="app-brand" to={isLoggedIn ? "/dashboard" : "/"} onClick={() => setMenuOpen(false)}>
          <span className="app-brand-icon"><img src="/lcu-prep-mark.svg" alt="" /></span>
          <span>LCU Prep</span>
        </Link>
        <nav className="app-desktop-nav" aria-label="Main navigation">{nav(false)}</nav>
        <button className="app-menu-button" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {menuOpen && <nav className="app-mobile-nav" aria-label="Mobile navigation">{nav(true)}</nav>}
    </header>
  );
}
