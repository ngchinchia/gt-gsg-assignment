import { NavLink } from "react-router";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import { GraduationCap } from "lucide-react";

const links = [
  { label: "Classes", to: "/" },
  { label: "Teachers", to: "/teachers" },
];

export default function Navbar() {
  return (
    <header className="border-b relative z-50 bg-white">
      <div className="container flex h-22 px-8 items-stretch">
        <div className="flex items-center">
          <NavLink to="/" className="flex items-center gap-2 text-primary">
            <GraduationCap className="h-6 w-6" color="#135BB4" />
            <span className="text-lg font-bold text-nav-blue">
              School Portal
            </span>
          </NavLink>
        </div>

        <NavigationMenu
          viewport={false}
          className="ml-12 h-full flex items-stretch"
        >
          <NavigationMenuList className="h-full flex items-stretch gap-1">
            {links.map((link) => (
              <NavigationMenuItem
                key={link.to}
                className="h-full flex items-stretch relative"
              >
                <NavLink
                  to={link.to}
                  viewTransition
                  className={
                    `flex h-full items-center px-4 text-sm font-medium transition-colors text-nav-blue relative`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {link.label}

                      {isActive && (
                        <div
                          className="absolute bottom-0 left-4 right-4 h-1 bg-nav-blue z-10"
                          style={{ viewTransitionName: "active-nav-line" }}
                        />
                      )}
                    </>
                  )}
                </NavLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>
      </div>
    </header>
  );
}
