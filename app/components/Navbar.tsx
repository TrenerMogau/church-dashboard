"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [giveModalOpen, setGiveModalOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    // Theme preference check
    const savedTheme = localStorage.getItem("theme");
    const isDark = savedTheme ? savedTheme === "dark" : document.documentElement.classList.contains("dark");
    setIsDarkMode(isDark);
    if (isDark) {
      document.documentElement.classList.add("dark");
      document.documentElement.classList.remove("light");
    } else {
      document.documentElement.classList.remove("dark");
      document.documentElement.classList.add("light");
    }

    // Scroll elevation trigger
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => {
    const nextDark = !isDarkMode;
    setIsDarkMode(nextDark);
    if (nextDark) {
      document.documentElement.classList.add("dark");
      document.documentElement.classList.remove("light");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      document.documentElement.classList.add("light");
      localStorage.setItem("theme", "light");
    }
  };

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Ministries", href: "/ministries" },
    { name: "Sermons", href: "/sermons" },
    { name: "Locations", href: "/locations" },
  ];

  return (
    <>
      {/* Animated Sticky Navbar */}
      <header
        className={`sticky top-0 z-50 transition-all duration-500 ease-in-out ${
          isScrolled
            ? "bg-surface/95 backdrop-blur-xl border-b border-primary/20 shadow-lg shadow-black/10 py-0"
            : "bg-surface/80 backdrop-blur-md border-b border-outline-variant/30 py-1"
        }`}
      >
        <div
          className={`flex justify-between items-center w-full px-4 md:px-12 max-w-[1440px] mx-auto transition-all duration-300 ${
            isScrolled ? "h-14 md:h-16" : "h-16 md:h-20"
          }`}
        >
          {/* Animated Brand Logo & Name */}
          <Link href="/" className="flex items-center gap-2.5 group cursor-pointer">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuD8Rp82EF3OVdNNShb1yX_TpkpV-fnXM3bSIENRvtPXH6c1boots88OWG-rGr7AE40W9SA_zADlPq4SlkeW-kv16MxrP5-23noXfgmY0bEa0Q2w2_W6p-nG521WBxlR3VusCa4FpdK86hS_NDp9MZBpmiFKjXP4cxEn5zIbJ_Ca0EZFx03XbVizulvlJu8rmPmyhEk2lwoJCHJNyWSV1By9-sJDkpbcUn-pDBcjU-6jYPs1625xlcHvzXe36Uax6gKuVQ"
              alt="Serious Christian Church Logo"
              className="h-7 md:h-8 w-auto object-contain transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3"
            />
            <span className="text-base md:text-lg font-extrabold tracking-tight text-primary font-display group-hover:text-primary-container transition-colors">
              Serious Christian Church
            </span>
          </Link>

          {/* Desktop Nav Links with Animated Expand-on-Hover Underline */}
          <nav className="hidden md:flex gap-8 items-center h-full">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-sm font-semibold transition-colors duration-300 py-2 px-1 relative flex items-center h-full group ${
                    isActive ? "text-primary font-bold" : "text-on-surface-variant hover:text-primary"
                  }`}
                >
                  <span className="group-hover:-translate-y-0.5 transition-transform duration-300">
                    {link.name}
                  </span>
                  {/* Animated Gold Expand-on-Hover Underline */}
                  <span
                    className={`absolute bottom-2 left-0 w-full h-[2px] bg-primary rounded-full transition-transform duration-300 ease-out origin-left ${
                      isActive
                        ? "scale-x-100 shadow-[0_0_8px_rgba(242,202,80,0.6)]"
                        : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Action Buttons: Borderless Controls & Give Action */}
          <div className="hidden md:flex items-center gap-2">
            {/* Borderless Theme Switcher with Rotate-on-Hover Animation */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl text-on-surface-variant hover:text-primary hover:bg-surface-container/70 transition-all duration-300 cursor-pointer flex items-center justify-center group active:scale-90"
              aria-label="Toggle Theme Mode"
              title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              <span className="material-symbols-outlined text-2xl group-hover:rotate-[180deg] transition-transform duration-500">
                {isDarkMode ? "light_mode" : "dark_mode"}
              </span>
            </button>

            {/* Borderless Login Icon Button with Scale Animation */}
            <Link
              href="/login"
              aria-label="Member Login"
              title="Member Login"
              className="p-2 rounded-xl text-on-surface-variant hover:text-primary hover:bg-surface-container/70 transition-all duration-300 flex items-center justify-center cursor-pointer group active:scale-90"
            >
              <span className="material-symbols-outlined text-2xl group-hover:scale-115 transition-transform">
                account_circle
              </span>
            </Link>

            {/* Give Action Button */}
            <button
              onClick={() => setGiveModalOpen(true)}
              className="bg-primary text-on-primary font-extrabold text-xs px-5 py-2 rounded-full hover:bg-primary-container transition-all duration-300 shadow-md hover:shadow-xl hover:scale-105 active:scale-95 cursor-pointer flex items-center gap-1.5 ml-2 group"
            >
              <span className="material-symbols-outlined text-base group-hover:rotate-12 transition-transform">
                volunteer_activism
              </span>
              Give
            </button>
          </div>

          {/* Mobile Menu & Action Controls */}
          <div className="md:hidden flex items-center gap-1">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl text-on-surface-variant hover:text-primary"
              aria-label="Toggle Theme Mode"
            >
              <span className="material-symbols-outlined text-2xl">
                {isDarkMode ? "light_mode" : "dark_mode"}
              </span>
            </button>
            <Link
              href="/login"
              aria-label="Member Login"
              className="p-2 rounded-xl text-on-surface-variant hover:text-primary"
            >
              <span className="material-symbols-outlined text-2xl">account_circle</span>
            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-on-surface p-2 focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              <span className="material-symbols-outlined text-2xl transition-transform duration-300">
                {mobileMenuOpen ? "close" : "menu"}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-surface/95 backdrop-blur-2xl border-b border-outline-variant/30 px-6 py-6 space-y-4 animate-in fade-in slide-in-from-top-4 duration-300">
            <nav className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-base font-semibold py-2 px-3 rounded-xl transition-all duration-200 ${
                    pathname === link.href
                      ? "bg-primary/10 text-primary font-bold pl-4"
                      : "text-on-surface-variant hover:text-primary hover:pl-4"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </nav>
            <div className="pt-4 border-t border-outline-variant/30 flex flex-col gap-3">
              <Link
                href="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center text-sm font-bold text-on-surface py-2.5 rounded-xl border border-outline-variant/50 flex items-center justify-center gap-2"
              >
                <span className="material-symbols-outlined text-xl">account_circle</span>
                Member Login
              </Link>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setGiveModalOpen(true);
                }}
                className="w-full bg-primary text-on-primary font-bold text-sm py-3 rounded-xl shadow cursor-pointer flex justify-center items-center gap-2"
              >
                <span className="material-symbols-outlined text-lg">volunteer_activism</span>
                Give
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Give Modal */}
      {giveModalOpen && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-md z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-surface-container border border-outline-variant rounded-2xl p-6 md:p-8 max-w-md w-full shadow-2xl space-y-6 relative animate-in zoom-in-95 duration-300">
            <button
              onClick={() => setGiveModalOpen(false)}
              className="absolute top-4 right-4 text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-2xl">close</span>
            </button>
            <div className="text-center space-y-2">
              <div className="w-14 h-14 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto border border-primary/20">
                <span className="material-symbols-outlined text-3xl">volunteer_activism</span>
              </div>
              <h3 className="text-2xl font-bold text-on-surface font-display">Support the Ministry</h3>
              <p className="text-sm text-on-surface-variant">
                Your tithes and offerings enable us to spread the gospel and serve our community.
              </p>
            </div>
            <div className="space-y-3">
              <button
                onClick={() => {
                  alert("Thank you for your generous gift!");
                  setGiveModalOpen(false);
                }}
                className="w-full bg-primary text-on-primary font-bold py-3 rounded-xl shadow hover:bg-primary-container transition-all cursor-pointer"
              >
                Give Online via Credit Card
              </button>
              <button
                onClick={() => {
                  alert("Bank Details: Serious Christian Church, Bank: FNB, Acc: 62819201920, Branch: 250655");
                }}
                className="w-full bg-surface-container-high text-on-surface border border-outline-variant/40 font-semibold py-3 rounded-xl hover:border-primary transition-all cursor-pointer text-sm"
              >
                EFT / Direct Bank Transfer
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
