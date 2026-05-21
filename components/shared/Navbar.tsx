"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Brain, Settings, Trophy, LayoutDashboard, Rocket } from "lucide-react";
import { useStore } from "@/store/useStore";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const { grade } = useStore();

  const navItems = [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "Subjects", href: "/subjects", icon: Brain },
    { name: "Arena", href: "/arena", icon: Rocket },
    { name: "Leaderboard", href: "/leaderboard", icon: Trophy },
    { name: "Settings", href: "/settings", icon: Settings },
  ];

  if (!grade && pathname !== "/" && pathname !== "/grade-selection") return null;

  return (
    <>
      {/* Desktop Top Nav */}
      <nav className="fixed top-0 w-full z-50 bg-black/50 backdrop-blur-md border-b border-white/10 hidden sm:block">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link href={grade ? "/dashboard" : "/"} className="flex items-center space-x-2 text-primary hover:opacity-80 transition">
            <Brain className="w-8 h-8" />
            <span className="font-bold text-xl">Brain Games</span>
          </Link>
          
          {grade && (
            <div className="flex items-center space-x-4">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={cn(
                      "flex items-center p-2 rounded-lg transition-colors hover:bg-white/5",
                      isActive ? "text-accent" : "text-muted-foreground"
                    )}
                    title={item.name}
                  >
                    <Icon className="w-6 h-6" />
                    <span className="ml-2 hidden md:block text-sm font-medium">{item.name}</span>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </nav>

      {/* Mobile Top Bar (logo only) */}
      <nav className="fixed top-0 w-full z-50 bg-black/50 backdrop-blur-md border-b border-white/10 sm:hidden">
        <div className="px-4 h-14 flex items-center justify-center">
          <Link href={grade ? "/dashboard" : "/"} className="flex items-center space-x-2 text-primary hover:opacity-80 transition">
            <Brain className="w-7 h-7" />
            <span className="font-bold text-lg">Brain Games</span>
          </Link>
        </div>
      </nav>

      {/* Mobile Bottom Tab Bar */}
      {grade && (
        <nav className="fixed bottom-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-xl border-t border-white/10 sm:hidden safe-area-bottom">
          <div className="flex items-center justify-around h-16 px-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname.startsWith(item.href);
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "flex flex-col items-center justify-center gap-0.5 py-1 px-2 rounded-xl transition-all min-w-[56px] touch-manipulation",
                    isActive
                      ? "text-primary"
                      : "text-muted-foreground active:text-white"
                  )}
                >
                  <Icon className={cn("w-5 h-5 transition-transform", isActive && "scale-110")} />
                  <span className="text-[10px] font-medium leading-tight">{item.name}</span>
                  {isActive && (
                    <div className="absolute -top-0.5 w-8 h-0.5 bg-primary rounded-full" />
                  )}
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </>
  );
}
