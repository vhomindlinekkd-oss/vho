'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect, useId } from 'react';
import { Facebook, Instagram, Youtube } from 'lucide-react';

export function Footer() {
  const [mounted, setMounted] = useState(false);
  const patternId = useId();

  useEffect(() => {
    setMounted(true);
  }, []);

  const currentYear = mounted ? new Date().getFullYear() : 2026;

  return (
    <footer className="bg-background pt-0 pb-0 w-full">
      <div className="w-full bg-primary text-primary-foreground overflow-hidden shadow-2xl relative border-b-8 border-accent">
        <div className="absolute inset-0 opacity-[0.05] pointer-events-none">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
             <pattern id={`footer-vho-${patternId}`} width="100" height="100" patternUnits="userSpaceOnUse">
                <path d="M0 50 Q 25 0, 50 50 T 100 50" fill="none" stroke="currentColor" strokeWidth="2" />
             </pattern>
             <rect width="100%" height="100%" fill={`url(#footer-vho-${patternId})`} />
          </svg>
        </div>

        <div className="relative z-10 container mx-auto px-4 sm:px-6 py-10 sm:py-12 md:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16">
            <div className="lg:col-span-2 space-y-6 sm:space-y-8 flex flex-col items-center lg:items-start text-center lg:text-left">
              <div className="space-y-4">
                <div className="flex items-center justify-center lg:justify-start gap-3">
                  <Image 
                    src="https://framerusercontent.com/images/Ha1gL06c5HabEEdIESUpJA3tw.png?width=400&height=350" 
                    alt="VARNADHAARA Logo" 
                    width={40} 
                    height={35} 
                    className="h-10 w-auto object-contain sm:h-12"
                  />
                  <h2 className="text-2xl sm:text-3xl font-black tracking-tighter uppercase text-white m-0 leading-none not-italic">VARNADHAARA</h2>
                </div>
                <p className="text-[15px] sm:text-[16px] font-medium opacity-90 max-w-[320px] not-italic leading-relaxed mx-auto lg:mx-0">
                  Ancient wisdom meets modern care. Eliminating health disparities in Kakinada through compassionate holistic healing.
                </p>
              </div>

              <div className="flex gap-4 sm:gap-5">
                <SocialLink label="Facebook" icon={<Facebook className="h-4 sm:h-5 w-4 sm:w-5" />} href="https://www.facebook.com/people/Varnna-Dhaara-Health-Organization/61582848609707/" />
                <SocialLink label="Instagram" icon={<Instagram className="h-4 sm:h-5 w-4 sm:w-5" />} href="https://www.instagram.com/varnnadhaara/" />
                <SocialLink label="YouTube" icon={<Youtube className="h-4 sm:h-5 w-4 sm:w-5" />} href="https://www.youtube.com/@varnnadhaarahealthorganizatioi" />
              </div>

              <div className="w-full h-44 sm:h-48 rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border border-white/20 bg-white">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3816.249464203388!2d82.20871047515553!3d16.96227518385408!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a382957f1c95217%3A0x8b0e5794d55caf8f!2sVarnadhaara%20Health%20Organization!5e0!3m2!1sen!2sin!4v1795095130240!5m2!1sen!2sin" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen 
                  loading="lazy" 
                  referrerPolicy="strict-origin-when-cross-origin"
                  title="VHO Office Location"
                />
              </div>
            </div>

            <div className="lg:col-span-3 grid grid-cols-2 sm:grid-cols-3 gap-8 sm:gap-10">
              <div className="text-left">
                <h3 className="text-lg sm:text-xl font-bold mb-6 sm:mb-8 uppercase tracking-tighter text-white not-italic">Organization</h3>
                <ul className="space-y-3 sm:space-y-4">
                  <FooterLink href="/about">About VHO</FooterLink>
                  <FooterLink href="/team">Our Experts</FooterLink>
                  <FooterLink href="/services">Our Spectrum</FooterLink>
                  <FooterLink href="/news">Awareness Blogs</FooterLink>
                  <FooterLink href="/contact">Support Desk</FooterLink>
                </ul>
              </div>

              <div className="col-span-1 sm:col-span-2 text-left">
                <h3 className="text-lg sm:text-xl font-bold mb-6 sm:mb-8 uppercase tracking-tighter text-white not-italic">Services & Support</h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 sm:gap-y-4">
                  <FooterLink href="/contact?service=Yoga Therapy">Yoga Therapy</FooterLink>
                  <FooterLink href="/contact?service=Reiki Healing">Reiki Healing</FooterLink>
                  <FooterLink href="/contact?service=Prosperity Reiki">Prosperity Reiki</FooterLink>
                  <FooterLink href="/contact?service=Gratitude Therapy">Gratitude Therapy</FooterLink>
                  <FooterLink href="/contact?service=NLP Training">NLP Training</FooterLink>
                  <FooterLink href="/contact?service=Psychotherapy">Psychotherapy</FooterLink>
                  <FooterLink href="/contact?service=Bach Flower Therapy">Bach Flower Therapy</FooterLink>
                  <FooterLink href="/contact?service=Geriatric Care">Geriatric Care</FooterLink>
                  <FooterLink href="/contact?service=Womb School">Womb School</FooterLink>
                  <FooterLink href="/contact?service=School Counselling">School Counselling</FooterLink>
                  <FooterLink href="/contact?service=Crystal Healing">Crystal Healing</FooterLink>
                  <FooterLink href="/contact?service=Home %26 Old Age Care">Home & Old Age Care</FooterLink>
                  <FooterLink href="/contact">Session Booking</FooterLink>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white text-black py-6 sm:py-8 px-4 border-t">
          <div className="container mx-auto flex justify-center items-center">
            <div className="text-[12px] sm:text-[14px] font-black text-gray-400 uppercase tracking-[0.2em] sm:tracking-[0.4em] text-center leading-loose max-w-2xl not-italic">
              © {currentYear} Varnadhaara Health Organization (VHO). Registered NGO. All Rights Reserved.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({ icon, href, label }: { icon: React.ReactNode; href: string; label: string }) {
  return (
    <Link 
      href={href} 
      aria-label={label}
      title={label}
      target={href !== '#' ? "_blank" : undefined}
      rel={href !== '#' ? "noopener noreferrer" : undefined}
      className="bg-white text-black p-2.5 sm:p-3 rounded-full hover:scale-110 hover:bg-accent hover:text-white transition-all shadow-md inline-flex items-center justify-center"
    >
      {icon}
    </Link>
  );
}

function FooterLink({ href, children }: { href: string, children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="text-[14px] sm:text-[16px] font-bold opacity-80 hover:opacity-100 hover:text-accent hover:translate-x-1 transition-all inline-block not-italic">
        {children}
      </Link>
    </li>
  );
}
