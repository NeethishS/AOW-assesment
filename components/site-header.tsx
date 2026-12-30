"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
];

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  return (
    <header className="w-full sticky top-0 left-0 z-50 bg-white">
      <nav className="relative flex flex-col w-full md:w-11/12 lg:w-4/5 max-w-4xl mx-auto bg-[#335f92] text-white md:rounded-b-3xl shadow-md">
        <div className="flex items-center justify-between px-4 md:px-6 py-2">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center shrink-0 focus:outline-none"
            aria-label="SkillKwiz Home"
          >
            <div className="bg-white rounded-xl px-2.5 py-1 shadow-sm flex items-center justify-center">
              <img
                src="/images/logo.svg"
                alt="SkillKwiz - How much do you know?"
                width={165}
                height={45}
                className="h-9 sm:h-10 w-auto object-contain block"
              />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:gap-2 lg:gap-4">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative group py-2 px-3 text-sm lg:text-base whitespace-nowrap transition-colors ${
                    isActive
                      ? "text-yellow-400 font-semibold"
                      : "text-white hover:text-yellow-200"
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    className={`absolute left-3 right-3 bottom-0 h-0.5 bg-gradient-to-r from-blue-400 to-yellow-400 transform origin-left transition-transform duration-300 ${
                      isActive
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              );
            })}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white p-1.5 rounded-lg hover:bg-white/10 focus:outline-none"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden flex flex-col items-center py-3 bg-[#335f92] rounded-b-3xl absolute top-full left-0 w-full shadow-lg border-t border-white/15">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative py-2.5 text-base w-full text-center transition-colors ${
                    isActive
                      ? "text-yellow-400 font-semibold"
                      : "text-white hover:text-yellow-200"
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        )}
      </nav>
    </header>
  );
}
