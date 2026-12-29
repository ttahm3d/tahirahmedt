"use client";

import Link from "next/link";
import { ThemeSwitcher } from "./theme-switcher";
import { useScroll } from "@/hooks/useScroll";
import Image from "next/image";
import Logo from "@/assets/TahirAhmedLogo.svg";
import { usePathname } from "next/navigation";
import classNames from "classnames";
import { FaBars, FaTimes } from "react-icons/fa";
import { useState } from "react";

export default function Header() {
  const scrolled = useScroll();

  const [openMenu, setOpenMenu] = useState<boolean>(false);
  const pathname = usePathname();

  const toggleMenu = () => {
    setOpenMenu((open) => !open);
  };

  const routes = [
    { name: "Home", path: "/" },
    { name: "Experience", path: "/experience" },
    { name: "Projects", path: "/projects" },
  ];

  return (
    <header
      className={classNames(
        "sticky top-0 z-50 w-full transition-colors duration-200 border-b",
        scrolled
          ? "bg-gray-1/80 backdrop-blur-md border-gray-5"
          : "bg-transparent border-transparent"
      )}
    >
      <div className="max-w-4xl mx-auto px-4 h-16 flex justify-between items-center">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-gray-12 font-semibold hover:opacity-80 transition-opacity"
        >
          <Image src={Logo} alt="Tahir Ahmed Logo" width={32} height={32} />
          <span className="text-sm tracking-tight hidden sm:inline">
            tahirahmedt
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          {routes.map((route) => {
            const active = pathname === route.path;
            return (
              <Link
                key={route.name}
                href={route.path}
                className={classNames(
                  "px-3 py-1.5 rounded-md text-sm font-medium transition-colors",
                  active
                    ? "text-gray-12 bg-gray-3"
                    : "text-gray-11 hover:text-gray-12 hover:bg-gray-3/50"
                )}
              >
                {route.name}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeSwitcher />
          <button
            type="button"
            aria-label={openMenu ? "Close menu" : "Open menu"}
            className="md:hidden p-2 rounded-md border border-gray-6 text-gray-11 hover:text-gray-12 hover:bg-gray-3 transition-colors cursor-pointer"
            onClick={toggleMenu}
          >
            {openMenu ? <FaTimes className="w-4 h-4" /> : <FaBars className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {openMenu && (
        <div className="md:hidden border-t border-gray-5 bg-gray-1/95 backdrop-blur-md px-4 py-4">
          <ul className="flex flex-col space-y-2">
            {routes.map((route) => {
              const active = pathname === route.path;
              return (
                <li key={route.name}>
                  <Link
                    href={route.path}
                    onClick={() => setOpenMenu(false)}
                    className={classNames(
                      "block px-3 py-2 rounded-md text-base font-medium transition-colors",
                      active
                        ? "text-gray-12 bg-gray-3"
                        : "text-gray-11 hover:text-gray-12 hover:bg-gray-3/50"
                    )}
                  >
                    {route.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </header>
  );
}
