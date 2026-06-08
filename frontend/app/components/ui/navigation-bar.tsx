import { useEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import { GraduationCap } from "lucide-react";

const links = [
  {
    label: "Classes",
    to: "/",
  },
  {
    label: "Teachers",
    to: "/teachers",
  },
];

export default function Navbar() {
  const location = useLocation();

  const navRef = useRef<HTMLDivElement>(null);

  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  const [indicator, setIndicator] = useState({
    left: 0,
    width: 0,
  });

  useEffect(() => {
    const activeLink = linkRefs.current[location.pathname];

    if (!activeLink || !navRef.current) {
      return;
    }

    const navRect = navRef.current.getBoundingClientRect();
    const linkRect = activeLink.getBoundingClientRect();

    setIndicator({
      left: linkRect.left - navRect.left,
      width: linkRect.width,
    });
  }, [location.pathname]);

  return (
    <header className="border-b">
      <div className="container flex h-22 px-8 items-center">
        <NavLink to="/" className="flex items-center gap-2 text-primary">
          <GraduationCap className="h-6 w-6" color="#135BB4" />
          <span className="text-lg font-bold text-nav-blue">School Portal</span>
        </NavLink>
        <NavigationMenu
          ref={navRef}
          viewport={false}
          className="relative ml-12 h-full"
        >
          <NavigationMenuList className="h-full gap-1">
            {links.map((link) => (
              <NavigationMenuItem key={link.to} className="h-full">
                <NavLink
                  ref={(el) => {
                    linkRefs.current[link.to] = el;
                  }}
                  to={link.to}
                  className={({ isActive }) =>
                    `
                      flex h-full items-center px-4
                      text-sm font-medium transition-colors
                   text-nav-blue
                    `
                  }
                >
                  {link.label}
                </NavLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
          <div
            className="absolute bottom-0 h-1 bg-nav-blue transition-all duration-300 ease-out"
            style={{
              left: indicator.left,
              width: indicator.width,
            }}
          />
        </NavigationMenu>
      </div>
    </header>
  );
}
