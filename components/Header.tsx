"use client";
import Link from "next/link";
import React from "react";

interface HeaderProps {
  search: string;
  setSearch: React.Dispatch<React.SetStateAction<string>>;
}

function Header({ search, setSearch }: HeaderProps) {
  return (
    <header className="flex justify-between items-center p-6 bg-black fixed w-full top-0 z-10">
      <a href="/">
        <img src="/logo.png" className="w-36" alt="Logo" />
      </a>
      <nav>
        <ul className="flex space-x-6 items-center">
          <li>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search movies..."
              className="p-2 rounded border border-gray-600 text-white"
            />
          </li>
          <li>
            <Link href="/" className="hover:text-gray-800">
              Нүүр хуудас
            </Link>
          </li>
          <li>
            <Link href="/" className="hover:text-gray-800">
              Кино сан
            </Link>
          </li>
          <li>
            <Link href="/" className="hover:text-gray-800">
              ТВ шоу
            </Link>
          </li>
          <li>
            <Link href="/" className="hover:text-gray-800">
              Миний жагсаалт
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
