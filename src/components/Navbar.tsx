"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import {
  Menu, X, Bell, Search, Zap, LogIn,
  Newspaper, Gift, Calendar, BookOpen, Home,
  TrendingUp, Sun, Moon
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/components/ThemeProvider";

const navLinks = [
  { href: "/", label: "Trang Chủ", icon: Home },
  { href: "/news", label: "Tin Tức", icon: Newspaper },
  { href: "/trending", label: "Xu Hướng", icon: TrendingUp },
  { href: "/airdrops", label: "Airdrop", badge: "Hot", icon: Gift },
  { href: "/events", label: "Sự Kiện", icon: Calendar },
  { href: "/courses", label: "Học Tập", icon: BookOpen },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || menuOpen
          ? "shadow-lg border-b"
          : "border-b border-transparent"
      }`}
      style={{
        background: scrolled || menuOpen
          ? "var(--card-bg)"
          : "transparent",
        borderBottomColor: scrolled || menuOpen ? "var(--card-border)" : "transparent",
        backdropFilter: scrolled || menuOpen ? "blur(16px) saturate(180%)" : "none",
      }}
    >
      <nav className="px-6 py-3.5">
        <div className="max-w-7xl mx-auto flex items-center justify-between">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group flex-shrink-0">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#00d4a1] to-cyan-400 flex items-center justify-center glow-green">
              <Zap className="w-4.5 h-4.5 text-black" />
            </div>
            <div>
              <span className="text-lg font-bold font-['Space_Grotesk']">
                <span className="gradient-text-green">Crypto</span>
                <span style={{ color: "var(--text-main)" }}>VN</span>
              </span>
              <p className="text-[10px] leading-none mt-0.5" style={{ color: "var(--text-muted)" }}>
                Tin tức crypto tiếng Việt
              </p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-0.5">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    active
                      ? "bg-[--primary]/10"
                      : "hover:bg-[--primary]/5"
                  }`}
                  style={{ color: active ? "var(--primary)" : "var(--text-sub)" }}
                >
                  {link.icon && <link.icon className="w-3.5 h-3.5" />}
                  {link.label}
                  {link.badge && (
                    <span className="px-1.5 py-0.5 text-[9px] font-black rounded-full bg-red-500 text-white leading-none">
                      {link.badge}
                    </span>
                  )}

                </Link>
              );
            })}
          </div>

          {/* Right side */}
          <div className="hidden md:flex items-center gap-2">
            <button className="p-2 rounded-lg transition-all" style={{ color: "var(--text-sub)" }}>
              <Search className="w-4 h-4" />
            </button>

            {/* Theme toggle */}
            <button onClick={toggleTheme}
              className="p-2 rounded-lg transition-all"
              style={{ color: "var(--text-sub)" }}
              title={theme === "dark" ? "Chuyển sang sáng" : "Chuyển sang tối"}
            >
              {theme === "dark"
                ? <Sun className="w-4 h-4 text-yellow-500" />
                : <Moon className="w-4 h-4" />
              }
            </button>

            <button className="relative p-2 rounded-lg transition-all" style={{ color: "var(--text-sub)" }}>
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full" style={{ background: "var(--primary)" }} />
            </button>

            <Button size="sm"
              className="flex items-center gap-1.5 font-semibold hover:opacity-90 transition-opacity text-xs px-3.5"
              style={{ background: "linear-gradient(135deg,#00d4a1 0%,#06b6d4 100%)", color: "#000" }}
            >
              <LogIn className="w-3.5 h-3.5" />
              Đăng nhập
            </Button>
          </div>

          {/* Mobile: theme toggle + hamburger */}
          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg"
              style={{ color: "var(--text-sub)" }}
            >
              {theme === "dark"
                ? <Sun className="w-4 h-4 text-yellow-500" />
                : <Moon className="w-4 h-4" />
              }
            </button>
            <button
              className="p-2 rounded-lg"
              style={{ color: "var(--text-sub)" }}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu – always opaque */}
        {menuOpen && (
          <div
            className="md:hidden border-t mobile-menu-panel"
            style={{
              background: "var(--card-bg)",
              borderColor: "var(--card-border)",
            }}
          >
            <div className="px-3 py-3 space-y-1">
              {navLinks.map((link) => {
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={`mobile-menu-item flex items-center gap-3 px-4 py-3.5 rounded-xl text-sm font-semibold transition-all`}
                    style={{
                      color: active ? "var(--primary)" : "var(--text-main)",
                      background: active ? "rgba(0,212,161,0.10)" : undefined,
                    }}
                  >
                    {link.icon && (
                      <span className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                            style={{ background: active ? "rgba(0,212,161,0.15)" : "var(--info-bg)" }}>
                        <link.icon className="w-4 h-4" />
                      </span>
                    )}
                    <span className="flex-1">{link.label}</span>
                    {link.badge && (
                      <span className="px-1.5 py-0.5 text-[9px] font-black rounded-full bg-red-500 text-white leading-none">
                        {link.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
            <div className="px-4 pb-5 pt-1 mobile-menu-item">
              <Button className="w-full flex items-center justify-center gap-2 font-bold py-3"
                style={{ background: "linear-gradient(135deg,#00d4a1 0%,#06b6d4 100%)", color: "#000" }}>
                <LogIn className="w-4 h-4" />
                Đăng nhập
              </Button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
