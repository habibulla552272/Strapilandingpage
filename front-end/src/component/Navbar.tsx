"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";

import { usePathname } from "next/navigation";
import { getNav, STRAPI_URL } from "../app/api";
import { NavigationItem } from "@/type/nav";

const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleMenu = () => setIsOpen(!isOpen);
  const pathname = usePathname();
  const [navData, setNavData] = useState<NavigationItem | null>(null);

  useEffect(() => {
    async function fetchNav() {
      const data = await getNav();

      if (Array.isArray(data)) {
        setNavData(data[0]);
      } else {
        setNavData(data);
      }
    }

    fetchNav();
  }, []);

  console.log("nav data", `${STRAPI_URL}${navData?.logo?.url}`);

  const parsenavigationList = (listString: string | undefined): string[] => {
    if (!listString) return [];
    return listString.split(",").map((item) => item.trim());
  };

  const menuNames = parsenavigationList(navData?.list);

  const getPath = (name: string) => {
    const lower = name.toLowerCase();
    if (lower === "home") return "/";
    if (lower === "contact us") return "/contact";
    return `/${lower.replace(/ /g, "-")}`;
  };

  const menuItems =
    menuNames.length > 0
      ? menuNames.map((name) => ({
          name,
          path: getPath(name),
        }))
      : [
          // Fallback if no data
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: "About", path: "/about" },
          { name: "Contact Us", path: "/contact" },
        ];
  console.log(
    "Logo URL:",
    navData?.logo?.url
      ? `${STRAPI_URL}${navData.logo.url}`
      : "/uploads/fallback.jpg"
  );

  return (
    <nav className="w-full bg-white shadow-md z-50">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2">
          <img
            src={
              navData?.logo?.url
                ? `${STRAPI_URL}${navData.logo.url}`
                : "/images/default-logo.jpg"
            }
            alt="logo"
            width={150}
            height={60}
            // priority
            className="object-contain"
          />
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center space-x-8 font-medium text-gray-700">
          {menuItems.map((item) => (
            <li key={item.path}>
              <Link
                href={item.path}
                className={`transition-colors ${
                  pathname === item.path
                    ? "text-blue-600 font-semibold border-b-2 border-blue-600"
                    : "hover:text-blue-600"
                }`}
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>

        {/* Hamburger Icon (Mobile) */}
        <button
          onClick={toggleMenu}
          className="md:hidden flex items-center justify-center p-2 rounded-md text-gray-700 hover:bg-gray-100 transition"
        >
          {/* Icons are commented out in original code, keeping as is but ensuring structure exists */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {isOpen ? (
              <path d="M18 6L6 18M6 6l12 12" />
            ) : (
              <path d="M3 12h18M3 6h18M3 18h18" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 bg-black text-white z-40 transform ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } transition-transform duration-300 ease-in-out md:hidden flex flex-col justify-center items-center`}
      >
        <button
          onClick={toggleMenu}
          className="absolute top-5 right-5 text-white hover:text-gray-400 transition"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>

        <ul className="flex flex-col space-y-6 mt-10 px-6 font-medium text-lg text-center">
          {menuItems.map((item) => (
            <li key={item.path}>
              <Link
                href={item.path}
                onClick={toggleMenu}
                className={`transition ${
                  pathname === item.path
                    ? "text-blue-400 font-semibold underline"
                    : "hover:text-blue-400"
                }`}
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default NavBar;
