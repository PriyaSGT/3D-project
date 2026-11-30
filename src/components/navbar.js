"use client";

import Link from "next/link";
import Image from "next/image";
import React from "react";
import {navLinks} from "@/constants/index";

export default function Navbar() {
  return (
    <header className="w-screen fixed flex-center bg-black px-6 py-4 z-50">
      <nav className="container mx-auto flex-between">
        <Link href="/">
          <img src="/logo.svg" alt="Logo" className="h-10 w-auto" />
        </Link>
        <ul className="flex space-x-4">
          {navLinks.map((link) => (
            <li key={link.label}>
                <Link href={link.href} className="text-white"> {link.label}</Link>
            </li>
          ))}
        </ul>
        <div className="flex justify-center">
            <button className="flex gap-2 text-white">
                <Image src="/search.svg" alt="Search" width={25} height={25} />
                <Image src="/cart.svg" alt="Cart" width={25} height={25} />
            </button>
        </div>
      </nav>
    </header>
  );
}
