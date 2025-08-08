
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, HeartHandshake } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const navLinks = [
  { href: '/#about', label: 'About Us' },
  { href: '/#projects', label: 'Projects' },
  { href: '/blog', label: 'Blog' },
  { href: '/#contact', label: 'Contact' },
];

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <HeartHandshake className="h-6 w-6 text-primary" />
          <span className="font-bold font-headline sm:inline-block">
            HopeHarbor
          </span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-foreground/60 transition-colors hover:text-foreground/80"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex flex-1 items-center justify-end space-x-4">
          <Button asChild>
            <Link href="/donate">Donate Now</Link>
          </Button>
          <button
            className="p-2 md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>
      {isMenuOpen && (
        <div
          className={cn(
            'md:hidden',
            'animate-in fade-in-20 slide-in-from-top-4'
          )}
        >
          <div className="container grid items-center gap-6 pb-8 pt-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex w-full items-center text-lg font-semibold text-muted-foreground"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
             <Link
                href="/admin/blog/new"
                className="flex w-full items-center text-lg font-semibold text-muted-foreground"
                onClick={() => setIsMenuOpen(false)}
              >
                Create Post
              </Link>
          </div>
        </div>
      )}
    </header>
  );
}
