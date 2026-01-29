'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { HiMenu, HiX } from 'react-icons/hi';
import Menu from './Menu';

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="bg-white shadow z-50 relative p-4 lg:py-8">
      <div className="mx-auto max-w-6xl flex items-center justify-between relative z-50">

        {/* LOGO */}
        <Link href="/" className="flex items-center">
          <Image
            src="/logo.png"
            alt="Logo"
            width={200}
            height={34}
            priority
          />
        </Link>
        {/* LOGO */}

        {/* DESKTOP MENU */}
        <div className="hidden lg:block">
          <Menu />
        </div>
        {/* DESKTOP MENU */}

        {/* MOBILE MENU OPENER */}
        <button
          data-testid="hamburger-button"
          className="lg:hidden text-gray-800 z-50 relative"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <HiX size={28} /> : <HiMenu size={28} />}
        </button>
      </div>
      {/* MOBILE MENU OPENER */}

      {/* MOBILE MENU */}
      {mobileOpen && (
        <div data-testid="mobile-menu" className="lg:hidden absolute top-full left-0 w-full bg-white shadow-md border-t border-gray-200 z-40">
          <Menu isMobile onClickLink={() => setMobileOpen(false)} />
        </div>
      )}
      {/* MOBILE MENU */}

    </header>
  );
}
