'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect, useCallback } from 'react';
import { 
  ArrowRight, 
  Heart, 
  Shield, 
  CheckCircle2, 
  X, 
  Activity,
  Clock,
  Images,
  Star
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Navbar } from '@/components/layout/Navbar';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi
} from "@/components/ui/carousel";
import Autoplay from 'embla-carousel-autoplay';
import { cn } from '@/lib/utils';

const CALENDAR_ID = 'vhomindlinekkd@gmail.com';
const GOOGLE_API_KEY = 'AIzaSyDmOWTD41TZo84LeVpktvyaBqMvE2BxCXM';

export default function LandingPage() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [upcomingEvents, setUpcomingEvents] = useState<any[]>([]);
  const [testimonials, setTestimonials] = useState<any[]>([]);
  const [googleReviewsUrl, setGoogleReviewsUrl] = useState('https://maps.app.goo.gl/6QHhN3RUqsynaNKP7');
  const [dynamicHeroImages, setDynamicHeroImages] = useState<string[]>([]);
  const [dynamicGalleryImages, setDynamicGalleryImages] = useState<{ id: string; url: string }[]>([]);

  useEffect(() => {
    fetch('/api/sessions', { cache: 'no-store' })
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data.sessions)) {
          setUpcomingEvents(data.sessions.slice(0, 3));
        }
      })
      .catch(() => {});
    fetch('/api/testimonials', { cache: 'no-store' })
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data.testimonials)) setTestimonials(data.testimonials);
        if (data.googleReviewsUrl) setGoogleReviewsUrl(data.googleReviewsUrl);
      })
      .catch(() => {});
    fetch('/api/gallery', { cache: 'no-store' })
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data.gallery)) {
          const hero = data.gallery.filter((g: any) => g.section === 'hero').map((g: any) => g.imageUrl).filter(Boolean);
          const gal = data.gallery.filter((g: any) => g.section === 'gallery').map((g: any) => ({ id: g.id, url: g.imageUrl })).filter((g: any) => g.url);
          if (hero.length > 0) setDynamicHeroImages(hero);
          if (gal.length > 0) setDynamicGalleryImages(gal);
        }
      })
      .catch(() => {});
  }, []);
  
  const founderImage = PlaceHolderImages.find(img => img.id === 'founder-hero-image')?.imageUrl;
  
  const heroSlides = [
    {
      id: "elderly-care-hero",
      title: "Pioneering Geriatric Care ",
      accent: "& Holistic Healing.",
      description: "Varnadhaara Health Organization offers specialized home nursing, dignified elderly care, and innovative holistic therapies in Kakinada.",
      primaryBtn: "Our Services",
      primaryHref: "/services",
      secondaryBtn: "About VHO",
      secondaryHref: "/about"
    },
    {
      id: "reiki-healing",
      title: "Advanced Therapy ",
      accent: "Rooted in Wisdom.",
      description: "Harness the power of Reiki, Sujok, and Gratitude Therapy. We combine professional psychological consultancy with ancient healing techniques.",
      primaryBtn: "Book Session",
      primaryHref: "/contact",
      secondaryBtn: "Meet Experts",
      secondaryHref: "/team"
    },
    {
      id: "community-health",
      title: "Serving Kakinada ",
      accent: "With Compassion.",
      description: "Committed to eliminating health disparities through professional community outreach and geriatric management across East Godavari.",
      primaryBtn: "Our Impact",
      primaryHref: "/news",
      secondaryBtn: "Contact Us",
      secondaryHref: "/contact"
    }
  ];

  const galleryImages = [
    { id: '1', url: 'https://res.cloudinary.com/sts56red/image/upload/v1795592712/1127202414530368.webp' },
    { id: '2', url: 'https://res.cloudinary.com/sts56red/image/upload/v1795592712/1128202412331667.webp' },
    { id: '3', url: 'https://res.cloudinary.com/sts56red/image/upload/v1795592712/11272024160008RT.webp' },
    { id: '4', url: 'https://res.cloudinary.com/sts56red/image/upload/v1795592710/12232025141200v3.webp' },
    { id: '5', url: 'https://res.cloudinary.com/sts56red/image/upload/v1795592711/11282024123052ty.webp' },
    { id: '6', url: 'https://res.cloudinary.com/sts56red/image/upload/v1795592711/11282024121209op.webp' },
    { id: '7', url: 'https://res.cloudinary.com/sts56red/image/upload/v1795592710/11272024145200IO.webp' },
  ];

  const fetchCalendarEvents = useCallback(async () => {
    const merged: any[] = [];
    try {
      const localRes = await fetch('/api/sessions', { cache: 'no-store' });
      if (localRes.ok) {
        const localData = await localRes.json();
        if (Array.isArray(localData.sessions)) {
          merged.push(...localData.sessions);
        }
      }
    } catch {
      // Ignore local fetch errors
    }
    try {
      const response = await fetch(
        `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(CALENDAR_ID)}/events?key=${GOOGLE_API_KEY}&timeMin=${new Date().toISOString()}&singleEvents=true&orderBy=startTime&maxResults=3`,
        { cache: 'no-store' }
      );
      if (response.ok) {
        const data = await response.json();
        if (Array.isArray(data.items) && data.items.length > 0) {
          const transformed = data.items.map((item: any) => {
            const start = new Date(item.start.dateTime || item.start.date);
            return {
              id: item.id,
              title: item.summary || 'VHO Session',
              day: start.getDate(),
              month: start.toLocaleDateString('en-US', { month: 'short' }).toUpperCase(),
              time: start.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              link: item.htmlLink || '/events',
            };
          });
          merged.push(...transformed);
        }
      }
    } catch {
      // Ignore calendar network errors silently
    }
    if (merged.length > 0) {
      setUpcomingEvents(merged.slice(0, 3));
    }
  }, []);

  useEffect(() => {
    if (!api) return;
    setCurrent(api.selectedScrollSnap());
    api.on("select", () => {
      setCurrent(api.selectedScrollSnap());
    });
  }, [api]);

  useEffect(() => {
    fetchCalendarEvents();
  }, [fetchCalendarEvents]);

  return (
    <div className="flex flex-col flex-1 text-center">
      <Navbar />
      
      <section className="relative min-h-[500px] lg:min-h-[85vh] flex items-center overflow-hidden bg-background">
        <Carousel 
          className="w-full" 
          opts={{ loop: true }}
          plugins={[Autoplay({ delay: 5000 })]}
        >
          <CarouselContent className="m-0">
            {heroSlides.map((slide, index) => {
              const img = PlaceHolderImages.find(p => p.id === slide.id);
              return (
                <CarouselItem key={index} className="p-0">
                  <div className="grid lg:grid-cols-2 gap-0 items-center min-h-[500px] lg:min-h-[85vh]">
                    <div className="flex items-center justify-center p-8 lg:p-20">
                      <div className="max-w-xl text-center lg:text-left">
                        <h1 className="mb-6 text-[32px] md:text-[50px] leading-tight">
                          {slide.title} <br className="hidden md:block" />
                          <span className="text-accent">{slide.accent}</span>
                        </h1>
                        <p className="text-muted-foreground mb-10 font-medium opacity-90 text-[18px] md:text-[20px] leading-relaxed">
                          {slide.description}
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                          <Link href={slide.primaryHref}>
                            <Button size="lg" className="bg-primary hover:bg-primary/90 px-10 font-black h-14 rounded-full shadow-2xl uppercase tracking-tighter group text-[16px]">
                              {slide.primaryBtn} <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                            </Button>
                          </Link>
                          <Link href={slide.secondaryHref}>
                            <Button size="lg" variant="outline" className="border-2 border-primary/20 text-primary hover:bg-primary/5 px-10 h-14 rounded-full font-black uppercase tracking-tighter text-[16px]">
                              {slide.secondaryBtn}
                            </Button>
                          </Link>
                        </div>
                      </div>
                    </div>
                    <div className="relative h-full min-h-[350px] bg-muted/10 flex items-center justify-center overflow-hidden">
                      <Image
                        src={dynamicHeroImages[index] || img?.imageUrl || 'https://picsum.photos/seed/vho/800/600'}
                        alt={slide.title}
                        fill
                        className="object-fill"
                        priority={index === 0}
                        unoptimized
                        data-ai-hint={img?.imageHint}
                      />
                    </div>
                  </div>
                </CarouselItem>
              );
            })}
          </CarouselContent>
        </Carousel>
      </section>

      <section className="bg-white py-16 md:py-24 text-center border-b border-primary/5">
        <div className="container max-w-5xl mx-auto px-4">
          <h2 className="mb-6 text-primary font-black uppercase text-[28px] md:text-[40px]">Professional Care in Kakinada</h2>
          <p className="text-muted-foreground mb-12 font-medium opacity-90 leading-relaxed max-w-3xl mx-auto text-[18px] md:text-[20px]">
            Varnadhaara Health Organization (VHO) integrates modern medical practices with ancient holistic traditions to provide the best geriatric care and psychological consultancy in Andhra Pradesh.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 max-w-4xl mx-auto">
            <FeatureItem icon={<Heart className="h-10 w-10" />} title="Geriatric Care" label="Elderly Excellence" />
            <FeatureItem icon={<Activity className="h-10 w-10" />} title="Holistic Therapy" label="Reiki & Sujok" />
            <FeatureItem icon={<Shield className="h-10 w-10" />} title="Expert Guidance" label="Dual Ph.D Led" />
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white overflow-hidden text-center">
        <div className="container max-w-6xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative max-w-[350px] mx-auto lg:max-w-none w-full">
              <div className="relative aspect-[4/5] bg-muted/10 rounded-[2rem] sm:rounded-[3rem] overflow-hidden border-8 border-white shadow-2xl">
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
            </div>
            <div className="text-center lg:text-left">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-black text-[14px] uppercase tracking-widest mb-6">
                <Shield className="h-4 w-4 text-accent" /> Expert Leadership
              </span>
              <h2 className="mb-6 leading-tight text-[30px] md:text-[40px] font-black text-primary uppercase">Meet Dr. Nandika Mahalakshmi Kumar</h2>
              <p className="text-muted-foreground mb-8 font-medium opacity-85 text-[18px] md:text-[20px]">
                Dr. Nandika Mahalakshmi Kumar is a distinguished scholar with a Dual Ph.D in Psychology and Alternative Medicine. As a Seva Ratna awardee, he leads VHO with a vision of compassionate, holistic community healing.
              </p>
              <div className="space-y-4 mb-10 text-left max-w-lg mx-auto lg:mx-0">
                <CheckListItem text="Specialist in Bach Flower Therapy & Reiki." />
                <CheckListItem text="Renowned Psychologist & Counselor." />
                <CheckListItem text="Awarded Seva Ratna for Humanitarian Service." />
              </div>
              <Link href="/about">
                <Button size="lg" className="rounded-full bg-primary hover:bg-primary/90 px-10 font-black h-14 uppercase tracking-tighter shadow-xl text-[16px]">
                  Full Biography <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 md:py-40 bg-background w-full text-center">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto mb-20 text-center">
            <span className="text-[14px] font-black tracking-[0.4em] text-muted-foreground uppercase mb-4 block">Visual Diary</span>
            <h2 className="mb-6 text-[32px] md:text-[50px] font-black text-primary uppercase leading-tight">Our Mission in Motion</h2>
            <p className="text-muted-foreground font-medium text-lg md:text-xl">Documenting our impact through community health camps and holistic sessions.</p>
          </div>

          <div className="relative w-full overflow-hidden mb-20 px-4 sm:px-0">
            <Carousel 
              setApi={setApi}
              opts={{ loop: true, align: 'center' }}
              plugins={[Autoplay({ delay: 5000 })]}
              className="w-full max-w-[1400px] mx-auto"
            >
              <CarouselContent className="m-0 items-center">
                {(dynamicGalleryImages.length > 0 ? dynamicGalleryImages : galleryImages).map((img, index) => (
                  <CarouselItem key={img.id} className="p-2 sm:p-4 basis-full sm:basis-[90%] md:basis-[80%] lg:basis-[75%]">
                    <div 
                      className={cn(
                        "relative aspect-[16/10] overflow-hidden transition-all duration-700 cursor-pointer rounded-[2.5rem] border-8 border-white",
                        current === index ? "scale-105 z-10 shadow-[0_35px_60px_-15px_rgba(0,0,0,0.3)] opacity-100" : "scale-90 opacity-30 blur-[2px] shadow-lg"
                      )}
                      onClick={() => setSelectedImage(img.url)}
                    >
                      <Image 
                        src={img.url} 
                        alt="VHO Event" 
                        fill 
                        className="object-fill"
                        unoptimized 
                      />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>
          </div>

          <div className="mt-12">
            <Link href="https://photos.app.goo.gl/eFGfTGCrz3ecntBX9" target="_blank" rel="noopener noreferrer">
              <Button size="lg" variant="outline" className="rounded-full border-2 border-primary/20 text-primary hover:bg-primary hover:text-white px-12 h-16 font-black uppercase tracking-tighter shadow-2xl transition-all group text-lg">
                <Images className="mr-3 h-6 w-6 group-hover:scale-125 transition-transform" /> View More Images
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 bg-muted/20 text-center border-y border-primary/5">
        <div className="container max-w-6xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <span className="text-[14px] font-black tracking-[0.4em] text-muted-foreground uppercase mb-3 block">Stay Informed</span>
              <h2 className="mb-6 font-black text-primary uppercase text-[28px] md:text-[38px]">Upcoming Sessions</h2>
              <div className="space-y-4 mb-10 max-w-md mx-auto lg:mx-0">
                {upcomingEvents.length > 0 ? upcomingEvents.map(event => (
                  <div key={event.id} className="flex bg-white rounded-2xl overflow-hidden shadow-lg border border-primary/5 group hover:border-accent transition-colors">
                    <div className="bg-primary text-white w-24 flex flex-col items-center justify-center p-3 group-hover:bg-accent transition-colors">
                      <span className="text-[14px] font-black uppercase opacity-80">{event.month}</span>
                      <span className="text-3xl font-black">{event.day}</span>
                    </div>
                    <div className="flex-1 p-5 flex items-center justify-between gap-4 text-left">
                      <div className="min-w-0">
                        <h4 className="font-black text-primary truncate text-[18px] uppercase m-0 leading-tight mb-1">{event.title}</h4>
                        <div className="flex items-center gap-1.5 text-muted-foreground text-[14px] font-bold uppercase tracking-widest">
                          <Clock className="h-4 w-4 text-accent" /> {event.time}
                        </div>
                      </div>
                      <Link href={event.link} target="_blank">
                        <Button size="sm" variant="ghost" className="text-primary hover:text-accent p-0 h-auto text-[14px] font-black uppercase tracking-widest">
                          Details
                        </Button>
                      </Link>
                    </div>
                  </div>
                )) : (
                  <div className="bg-white/50 p-8 rounded-2xl border border-dashed border-primary/20 text-center">
                    <p className="text-[16px] font-black uppercase tracking-widest text-muted-foreground">Check official schedule for details</p>
                  </div>
                )}
              </div>
              <Link href="/events">
                <Button size="lg" className="rounded-full bg-primary hover:bg-primary/90 px-10 font-black h-14 uppercase tracking-tighter shadow-xl text-[16px]">
                  Explore Full Schedule <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
            <div className="relative aspect-video rounded-[2.5rem] overflow-hidden border-8 border-white shadow-2xl">
              <Image 
                src="https://res.cloudinary.com/sts56red/image/upload/v1795603318/WhatsApp_Image_2026-10-27_at_15.23.47_1.jpg" 
                alt="VHO Community" 
                fill 
                className="object-fill"
                unoptimized 
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-white border-t border-primary/5">
        <div className="container max-w-6xl mx-auto px-4 text-center">
          <span className="text-[14px] font-black tracking-[0.4em] text-muted-foreground uppercase mb-3 block">Community Voices</span>
          <h2 className="mb-4 font-black text-primary uppercase text-[28px] md:text-[38px]">Client Testimonials &amp; Google Reviews</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-12 text-[16px] md:text-[18px] font-medium">
            Verified experiences from families and patients across Kakinada &amp; East Godavari.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left mb-10">
            {testimonials.map((rev) => (
              <div key={rev.id} className="bg-muted/15 border border-primary/10 rounded-3xl p-6 flex flex-col justify-between shadow-sm">
                <div>
                  <div className="flex items-center gap-1 text-amber-500 mb-3">
                    {Array.from({ length: rev.rating || 5 }).map((_, idx) => (
                      <Star key={idx} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-foreground/85 text-[15px] leading-relaxed mb-4">&ldquo;{rev.text}&rdquo;</p>
                </div>
                <div className="border-t border-primary/10 pt-3 flex items-center justify-between">
                  <span className="font-black text-primary uppercase text-sm">{rev.name}</span>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">{rev.source}</span>
                </div>
              </div>
            ))}
          </div>
          <Link href={googleReviewsUrl} target="_blank" rel="noopener noreferrer">
            <Button size="lg" variant="outline" className="rounded-full border-2 border-primary/20 text-primary hover:bg-primary/5 px-8 font-black h-12 uppercase tracking-tighter text-[15px]">
              View &amp; Write Google Review <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-[95vw] max-h-[90vh] p-0 border-none bg-black/95 flex items-center justify-center">
          <DialogTitle className="sr-only">VHO Activity Preview</DialogTitle>
          <div className="relative w-full h-[85vh]">
            {selectedImage && (
              <Image src={selectedImage} alt="VHO Event Detail" fill className="object-fill" priority unoptimized />
            )}
            <button className="absolute top-4 right-4 text-white hover:bg-white/10 rounded-full h-10 w-10 flex items-center justify-center bg-black/20 backdrop-blur-sm" onClick={() => setSelectedImage(null)}>
              <X className="h-6 w-6" />
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function FeatureItem({ icon, title, label }: { icon: React.ReactNode, title: string, label: string }) {
  return (
    <div className="flex flex-col items-center group">
      <div className="p-6 rounded-[2rem] bg-muted/20 group-hover:bg-primary transition-all duration-500 mb-4 shadow-sm group-hover:-translate-y-1">
        <div className="text-primary group-hover:text-white transition-all duration-500">{icon}</div>
      </div>
      <h3 className="mb-1 text-primary font-black text-center text-[22px] md:text-[26px]">{title}</h3>
      <p className="text-[14px] font-black uppercase tracking-[0.2em] opacity-60 text-center">{label}</p>
    </div>
  );
}

function CheckListItem({ text }: { text: string }) {
  return (
    <div className="flex gap-3 items-start">
      <div className="p-1 rounded-full bg-accent/20 mt-1 shrink-0"><CheckCircle2 className="h-4 w-4 text-accent" /></div>
      <p className="font-bold text-primary/80 text-[18px] md:text-[20px] leading-tight">{text}</p>
    </div>
  );
}