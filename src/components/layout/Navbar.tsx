'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Info, Stethoscope, Newspaper, PhoneCall, Home, Users, Menu } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const navItems = [
  { label: 'Home', href: '/', icon: Home },
  { label: 'About', href: '/about', icon: Info },
  { label: 'Our Team', href: '/team', icon: Users },
  { label: 'Services', href: '/services', icon: Stethoscope },
  { label: 'Blogs', href: '/news', icon: Newspaper },
  { label: 'Contact Us', href: '/contact', icon: PhoneCall },
];

export function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 shadow-sm">
      <div className="container mx-auto px-4 flex h-20 items-center justify-between">
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center space-x-3">
            <Image 
              src="https://framerusercontent.com/images/Ha1gL06c5HabEEdIESUpJA3tw.png?width=400&height=350" 
              alt="VARNADHAARA Logo" 
              width={56} 
              height={49} 
              className="h-14 w-auto object-contain"
            />
            <div className="flex flex-col">
              <span className="font-headline text-xl font-black text-primary tracking-tighter leading-none uppercase">VARNADHAARA</span>
              <span className="text-[12px] font-bold text-accent uppercase tracking-widest">Health Organization</span>
            </div>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link key={item.label} href={item.href}>
                <Button
                  variant={isActive ? 'secondary' : 'ghost'}
                  className={cn(
                    "flex items-center gap-2 font-bold transition-all text-[15px] rounded-full h-10",
                    isActive ? "text-primary bg-primary/10" : "text-muted-foreground hover:text-primary"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Button>
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-4">
          <Link href="/contact" className="hidden xl:flex">
            <Button className="bg-primary hover:bg-primary/90 rounded-full px-8 font-black shadow-lg shadow-primary/20 text-[14px] uppercase tracking-widest h-11 transition-transform active:scale-95">
              Support Mission
            </Button>
          </Link>

          {/* Mobile Navigation Trigger */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden text-primary h-12 w-12 rounded-xl">
                <Menu className="h-8 w-8" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px] rounded-l-[3rem] border-l-primary/10">
              <SheetHeader className="text-left pb-8 border-b">
                <SheetTitle className="flex items-center gap-3">
                   <Image 
                     src="https://framerusercontent.com/images/Ha1gL06c5HabEEdIESUpJA3tw.png?width=400&height=350" 
                     alt="VARNADHAARA Logo" 
                     width={40} 
                     height={35} 
                     className="h-10 w-auto object-contain"
                   />
                   <span className="font-headline font-black text-primary tracking-tighter uppercase">VARNADHAARA</span>
                </SheetTitle>
              </SheetHeader>
              <div className="flex flex-col gap-3 mt-8">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = pathname === item.href;
                  return (
                    <Link 
                      key={item.label} 
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                    >
                      <Button
                        variant={isActive ? 'secondary' : 'ghost'}
                        className={cn(
                          "w-full justify-start gap-4 font-black h-14 rounded-2xl text-[16px] px-6 uppercase tracking-widest",
                          isActive ? "text-primary bg-primary/10 shadow-sm" : "text-muted-foreground"
                        )}
                      >
                        <Icon className="h-6 w-6" />
                        {item.label}
                      </Button>
                    </Link>
                  );
                })}
                <div className="mt-10 pt-8 border-t">
                  <Link href="/contact" onClick={() => setIsOpen(false)}>
                    <Button className="w-full bg-primary hover:bg-primary/90 py-8 text-xl font-black rounded-full uppercase tracking-tighter shadow-xl shadow-primary/20">
                      Support Mission
                    </Button>
                  </Link>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
