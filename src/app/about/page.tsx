'use client';

import Image from 'next/image';
import { Navbar } from '@/components/layout/Navbar';
import { Card, CardTitle } from '@/components/ui/card';
import { Heart, Target, Award, GraduationCap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { use, useEffect } from 'react';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function AboutPage(props: {
  params: Promise<any>;
  searchParams: Promise<any>;
}) {
  // Explicitly unwrap Next.js 15 dynamic APIs to avoid enumeration warnings
  use(props.params);
  use(props.searchParams);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const founderImage = PlaceHolderImages.find(img => img.id === 'founder-hero-image')?.imageUrl;

  return (
    <div className="flex flex-col min-h-screen bg-background text-center flex-1">
      <Navbar />
      
      <main className="w-full py-12 md:py-20 text-center flex-1">
        <header className="container mx-auto px-4 mb-16 max-w-6xl">
          <h1 className="mb-6 text-[32px] md:text-[48px] text-center uppercase font-black">About VHO</h1>
          <div className="text-[17px] md:text-[18px] text-muted-foreground leading-relaxed font-medium opacity-90 space-y-6 text-center max-w-4xl mx-auto">
            <p>
              Founded in 2017 in the heart of Kakinada, Andhra Pradesh, Varnadhara Health Organization (VHO) is a leading non-governmental organization (NGO) dedicated to advancing holistic healthcare and alternative medicine. Operating on the core belief that true wellness requires harmony across the mind, body, and spirit, VHO takes an integrated approach to physical, mental, and emotional well-being.
            </p>
            <p>
              Over nearly a decade of dedicated community service, VHO has positively transformed hundreds of lives and empowered thousands of students. Through targeted health awareness campaigns, educational workshops, knowledge-sharing platforms, and grassroots community welfare initiatives, the organization bridges the gap between traditional healing practices and modern preventive care.
            </p>
            <p>
              Today, Varnadhara Health Organization stands as a pillar of public health in Kakinada—committed to building a healthier, better-informed, and self-reliant society for generations to come.
            </p>
          </div>
          <div className="h-1.5 w-32 bg-primary/20 mx-auto rounded-full my-10" />
        </header>

        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto mb-20">
            {/* Founder Card */}
            <div className="lg:col-span-2 bg-white p-8 md:p-14 rounded-[2.5rem] shadow-2xl border border-muted/20 flex flex-col md:flex-row gap-10 items-center text-center md:text-left h-auto">
              <div className="relative w-full max-w-[220px] md:max-w-none md:w-[45%] shrink-0">
                <div className="aspect-[4/5] bg-muted/10 rounded-[2rem] overflow-hidden mb-8 border-4 border-white shadow-xl relative">
                   {founderImage && (
                     <Image 
                      src={founderImage} 
                      alt="Dr. Nandika Mahalakshmi Kumar" 
                      fill 
                      className="object-fill" 
                      unoptimized 
                      data-ai-hint="doctor portrait" 
                    />
                   )}
                </div>
                <div className="flex gap-3 justify-center">
                  <div className="bg-accent/5 px-4 py-2 rounded-xl text-center border border-accent/10">
                    <Award className="h-5 w-5 text-accent mx-auto mb-1" />
                    <p className="text-[11px] font-black uppercase tracking-widest text-accent">Seva Ratna</p>
                  </div>
                  <div className="bg-primary/5 px-4 py-2 rounded-xl text-center border border-primary/10">
                    <GraduationCap className="h-5 w-5 text-primary mx-auto mb-1" />
                    <p className="text-[11px] font-black uppercase tracking-widest text-primary">Dual Ph.D</p>
                  </div>
                </div>
              </div>
              <div className="space-y-6">
                <div className="space-y-2">
                  <h3 className="text-[14px] md:text-[16px] font-black text-accent uppercase tracking-[0.4em] mb-1">Meet Our Founder</h3>
                  <h4 className="text-2xl md:text-4xl font-black text-primary uppercase leading-tight">Dr. Nandika Mahalakshmi Kumar</h4>
                </div>
                <div className="space-y-4 text-[17px] md:text-[18px] text-muted-foreground leading-relaxed font-medium">
                  <p>Dr. Nandika Mahalakshmi Kumar is a distinguished scholar and humanitarian, holding dual Ph.Ds in Psychology and Alternative Medicine.</p>
                  <p>Renowned for his extensive contributions to geriatric care and community health, he has mentored countless individuals on stress management and holistic wellness.</p>
                  <p>His selfless service has earned him the prestigious <span className="text-accent font-bold">"SEVA RATNA"</span> award, reflecting a lifetime of dedication to the well-being of others.</p>
                </div>
              </div>
            </div>

            {/* Mission & Vision Stack */}
            <div className="grid grid-cols-1 gap-8 h-full">
              <Card className="border-none shadow-xl bg-primary text-primary-foreground rounded-[2rem] p-8 flex flex-col items-center justify-center text-center group hover:scale-[1.02] transition-transform">
                <Target className="h-10 w-10 text-accent mb-6" />
                <CardTitle className="text-xl md:text-2xl font-black uppercase tracking-tighter mb-4 text-white">Our Mission</CardTitle>
                <p className="text-[15px] md:text-[16px] opacity-90 leading-relaxed text-white mb-0">
                  To deliver compassionate healthcare that integrates modern medical practices with ancient holistic wisdom.
                </p>
              </Card>
              <Card className="border-none shadow-xl bg-white rounded-[2rem] p-8 border border-muted/20 flex flex-col items-center justify-center text-center group hover:scale-[1.02] transition-transform">
                <Heart className="h-10 w-10 text-primary mb-6" />
                <CardTitle className="text-xl md:text-2xl font-black text-primary uppercase tracking-tighter mb-4">Our Vision</CardTitle>
                <p className="text-[15px] md:text-[16px] text-muted-foreground leading-relaxed mb-0">
                  To eliminate health disparities through global leadership in physical, mental, and emotional well-being.
                </p>
              </Card>
            </div>
          </div>

          <section className="mb-20 bg-primary text-primary-foreground p-10 md:p-16 rounded-[2.5rem] shadow-2xl relative overflow-hidden max-w-5xl mx-auto">
            <div className="relative z-10 max-w-3xl mx-auto text-center">
              <h2 className="text-white mb-6 text-[30px] md:text-[40px] font-black uppercase">Join Our Mission</h2>
              <p className="text-[17px] md:text-[20px] opacity-90 mb-10 font-medium leading-relaxed text-white">
                Become part of our dedicated community of healers and help us make holistic healthcare accessible to all.
              </p>
              <Link href="/contact?service=Join Our Team">
                <Button size="lg" className="bg-white text-primary hover:bg-white/90 font-black px-12 h-14 rounded-full uppercase tracking-tighter shadow-xl text-[17px]">
                  Volunteer With Us
                </Button>
              </Link>
            </div>
            <div className="absolute -right-20 -bottom-20 opacity-10">
               <Heart className="h-64 w-64 text-white rotate-12" />
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
