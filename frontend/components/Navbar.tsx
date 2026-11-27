"use client";

import { useEffect, useState } from "react";
import { AccountPanel } from "./AccountPanel";
import { Logo, LogoMark } from "./Logo";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed left-0 right-0 top-0 z-50">
      <div className={`mx-auto border-b border-white/10 bg-background/80 backdrop-blur-xl transition-all ${isScrolled ? "max-w-7xl rounded-b-xl shadow-xl" : "w-full"}`}>
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <div className="flex items-center gap-3">
            <LogoMark size="md" className="flex md:hidden" />
            <Logo size="md" className="hidden md:flex" />
            <span className="ml-2 text-lg font-bold">OpenCouncil</span>
          </div>
          <AccountPanel />
        </div>
      </div>
    </header>
  );
}
