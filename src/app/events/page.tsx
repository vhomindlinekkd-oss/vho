'use client';

import { useState, useEffect, useMemo, useCallback } from 'react';
import Image from 'next/image';
import { Navbar } from '@/components/layout/Navbar';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { RefreshCw, Clock, MapPin, ChevronLeft, ChevronRight, Calendar as CalendarIcon } from 'lucide-react';

const CALENDAR_ID = 'vhomindlinekkd@gmail.com';
const GOOGLE_API_KEY = 'AIzaSyDmOWTD41TZo84LeVpktvyaBqMvE2BxCXM';

const MOCK_SESSIONS = [
  {
    id: 'mock-e1',
    day: 12,
    month: 'FEB',
    year: 2024,
    timeRange: '10:30 AM - 12:30 PM IST',
    title: 'Holistic Stress Management',
    location: 'VARNADHAARA CENTER',
    link: 'https://calendar.google.com'
  },
  {
    id: 'mock-e2',
    day: 24,
    month: 'FEB',
    year: 2024,
    timeRange: '04:00 PM - 06:00 PM IST',
    title: 'Reiki & Meditation Circle',
    location: 'MAIN CLINIC',
    link: 'https://calendar.google.com'
  }
];

export default function EventsPage() {
  const [mounted, setMounted] = useState(false);
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [viewDate, setViewDate] = useState<Date>(new Date());
  const [calendarDate, setCalendarDate] = useState<{
    monthName: string;
    year: number;
    days: number[];
    firstDayOffset: number;
    currentDay: number | null;
  } | null>(null);

  const daysOfWeek = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
  
  const fetchEvents = useCallback(async (date: Date) => {
    setLoading(true);
    setError(null);
    
    try {
      const startOfMonth = new Date(date.getFullYear(), date.getMonth(), 1).toISOString();
      const endOfMonth = new Date(date.getFullYear(), date.getMonth() + 1, 0, 23, 59, 59).toISOString();

      const targetMonth = date.toLocaleDateString('en-US', { month: 'short' }).toUpperCase();
      const targetYear = date.getFullYear();
      const combined: any[] = [];

      try {
        const localRes = await fetch('/api/sessions', { cache: 'no-store' });
        if (localRes.ok) {
          const localData = await localRes.json();
          const localSessions = (localData.sessions || [])
            .filter((s: any) => String(s.month || '').toUpperCase() === targetMonth && Number(s.year || targetYear) === targetYear)
            .map((s: any) => ({
              id: s.id,
              dateFull: `${s.day} ${s.month} ${s.year || targetYear}`,
              day: Number(s.day),
              month: String(s.month).toUpperCase(),
              year: Number(s.year || targetYear),
              timeRange: s.time,
              title: s.title,
              status: 'SCHEDULED',
              location: s.location || 'VARNADHAARA CENTER',
              link: s.link || '/contact',
            }));
          combined.push(...localSessions);
        }
      } catch {
        // Ignore local sessions error
      }

      try {
        const response = await fetch(
          `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(CALENDAR_ID)}/events?key=${GOOGLE_API_KEY}&timeMin=${startOfMonth}&timeMax=${endOfMonth}&singleEvents=true&orderBy=startTime`,
          { cache: 'no-store' }
        );
        if (response.ok) {
          const data = await response.json();
          if (Array.isArray(data.items) && data.items.length > 0) {
            const transformed = data.items.map((item: any) => {
              const start = new Date(item.start.dateTime || item.start.date);
              const end = new Date(item.end.dateTime || item.end.date);
              return {
                id: item.id,
                dateFull: start.toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' }).toUpperCase(),
                day: start.getDate(),
                month: start.toLocaleDateString('en-US', { month: 'short' }).toUpperCase(),
                year: start.getFullYear(),
                timeRange: `${start.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} - ${end.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} IST`,
                title: item.summary || 'VHO Session',
                status: 'LIVE',
                location: item.location || 'VARNADHAARA CENTER',
                link: item.htmlLink,
              };
            });
            combined.push(...transformed);
          }
        }
      } catch {
        // Ignore calendar fetch error
      }

      setEvents(combined);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    setMounted(true);
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    
    const month = viewDate.getMonth();
    const year = viewDate.getFullYear();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const firstDay = new Date(year, month, 1).getDay();
    const today = new Date();

    setCalendarDate({
      monthName: viewDate.toLocaleString('default', { month: 'long' }),
      year: year,
      days: Array.from({ length: daysInMonth }, (_, i) => i + 1),
      firstDayOffset: firstDay,
      currentDay: today.getMonth() === month && today.getFullYear() === year ? today.getDate() : null
    });

    fetchEvents(viewDate);
  }, [viewDate, fetchEvents, mounted]);

  const highlightedDates = useMemo(() => events.map(e => e.day), [events]);

  const handlePrevMonth = () => {
    setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 1));
  };

  const handleSyncCalendar = () => {
    const url = `https://calendar.google.com/calendar/render?cid=${encodeURIComponent(CALENDAR_ID)}`;
    window.open(url, '_blank');
  };

  if (!mounted || !calendarDate) {
    return (
      <div className="flex flex-col min-h-screen bg-background flex-1">
        <Navbar />
        <main className="container py-32 flex flex-col items-center justify-center flex-1">
          <RefreshCw className="h-12 w-12 text-primary animate-spin opacity-20 mb-4" />
          <p className="text-[14px] font-black uppercase tracking-widest text-muted-foreground animate-pulse">Syncing Calendar...</p>
        </main>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground text-center flex-1">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8 md:py-16 text-center flex-1">
        <div className="max-w-6xl mx-auto text-center">
          
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            
            <div className="bg-white rounded-[1.5rem] sm:rounded-[2.5rem] p-6 sm:p-10 shadow-2xl border border-primary/5 flex flex-col items-center">
              <div className="flex flex-col items-center gap-2 mb-8 md:mb-12 w-full">
                <div className="flex items-center justify-between w-full max-w-md mx-auto mb-4">
                  <Button variant="ghost" size="icon" onClick={handlePrevMonth} className="h-12 w-12 rounded-full text-primary hover:bg-primary/10">
                    <ChevronLeft className="h-8 w-8" />
                  </Button>
                  <h1 className="text-[28px] sm:text-[36px] md:text-[50px] font-headline font-black text-primary tracking-[0.1em] uppercase not-italic text-center m-0">
                    {calendarDate.monthName}
                  </h1>
                  <Button variant="ghost" size="icon" onClick={handleNextMonth} className="h-12 w-12 rounded-full text-primary hover:bg-primary/10">
                    <ChevronRight className="h-8 w-8" />
                  </Button>
                </div>
                <span className="bg-primary/10 px-4 py-1 rounded-full text-[14px] font-black tracking-widest text-primary border border-primary/20 text-center uppercase">
                  {calendarDate.year} OFFICIAL SCHEDULE
                </span>
              </div>

              <div className="w-full max-w-sm mx-auto">
                <div className="grid grid-cols-7 text-center mb-6 border-b border-primary/5 pb-4">
                  {daysOfWeek.map(day => (
                    <div key={day} className="text-[12px] sm:text-[14px] font-black tracking-[0.1em] text-muted-foreground/60 uppercase text-center">
                      {day}
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-7 text-center gap-y-6 sm:gap-y-8 relative min-h-[220px]">
                  {Array.from({ length: calendarDate.firstDayOffset }).map((_, i) => (
                    <div key={`empty-${i}`} className="h-8 w-8 sm:h-10 sm:w-10 mx-auto" />
                  ))}
                  
                  {calendarDate.days.map(day => {
                    const isHighlighted = highlightedDates.includes(day);
                    const isToday = calendarDate.currentDay === day;
                    
                    return (
                      <div key={day} className="relative flex items-center justify-center">
                        {isHighlighted && (
                          <div className="absolute inset-0 bg-accent h-8 w-8 sm:h-10 sm:w-10 mx-auto -my-0.5 shadow-lg shadow-accent/30 rounded-full animate-in zoom-in" />
                        )}
                        <span className={cn(
                          "relative z-10 text-[16px] sm:text-lg font-bold transition-colors",
                          isHighlighted ? "text-white" : "text-muted-foreground/30",
                          isToday && !isHighlighted && "text-primary border-b-2 border-primary"
                        )}>
                          {day}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-12 flex gap-8 justify-center">
                 <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full bg-accent shadow-sm" />
                    <span className="text-[14px] font-black uppercase tracking-widest text-muted-foreground">Active Session</span>
                 </div>
                 <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full border border-primary" />
                    <span className="text-[14px] font-black uppercase tracking-widest text-muted-foreground">Today</span>
                 </div>
              </div>
            </div>

            <div className="space-y-6 sm:space-y-8 text-center lg:text-left">
              <div className="flex flex-col gap-5 text-center lg:text-left items-center lg:items-start">
                <h2 className="text-[24px] sm:text-[30px] font-headline font-black text-primary tracking-tight uppercase not-italic text-center lg:text-left">
                  {calendarDate.monthName} Sessions
                </h2>
                <div className="flex flex-col sm:flex-row gap-3 w-full justify-center lg:justify-start">
                  <Button 
                    onClick={handleSyncCalendar}
                    className="bg-primary hover:bg-primary/90 text-white font-black rounded-full h-12 px-8 shadow-xl shadow-primary/20 uppercase tracking-tighter"
                  >
                    Sync Official Calendar
                  </Button>
                  <Button 
                    variant="outline"
                    onClick={() => fetchEvents(viewDate)}
                    disabled={loading}
                    className="h-12 w-12 rounded-full border-primary/20 text-primary"
                  >
                    <RefreshCw className={cn("h-5 w-5", loading && "animate-spin")} />
                  </Button>
                </div>
              </div>

              <div className="space-y-6 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
                {loading && events.length === 0 ? (
                  <div className="text-center py-20 bg-white rounded-[2.5rem] border border-primary/10">
                    <p className="text-muted-foreground font-bold uppercase tracking-widest text-[14px]">Loading sessions...</p>
                  </div>
                ) : events.length > 0 ? events.map((session) => (
                  <div 
                    key={session.id} 
                    className="group relative flex bg-white rounded-[1.5rem] sm:rounded-[2rem] overflow-hidden shadow-xl border border-primary/5 transition-all hover:-translate-y-1"
                  >
                    <div className="bg-primary text-white w-24 sm:w-28 flex flex-col items-center justify-center p-4 relative overflow-hidden shrink-0">
                      <div className="absolute top-0 right-0 left-0 h-3 bg-black/10" />
                      <span className="text-[14px] font-black uppercase tracking-widest opacity-80 mb-1">{session.month}</span>
                      <span className="text-3xl sm:text-5xl font-black leading-none mb-1">{session.day}</span>
                      <div className="absolute bottom-0 right-0 left-0 h-3 bg-black/10" />
                      <div className="absolute top-1/2 -left-4 -translate-y-1/2 w-8 h-8 bg-background rounded-full" />
                      <div className="absolute top-1/2 -right-4 -translate-y-1/2 w-8 h-8 bg-white rounded-full z-10 border-l border-primary/20 shadow-inner" />
                    </div>

                    <div className="flex-1 p-6 sm:p-8 flex items-center justify-between gap-6 text-left">
                      <div className="space-y-3 min-w-0">
                        <h3 className="text-xl sm:text-2xl font-headline font-black tracking-tight uppercase text-primary leading-tight m-0 truncate text-left">
                          {session.title}
                        </h3>
                        <div className="space-y-1 text-muted-foreground text-[14px] font-bold uppercase tracking-widest">
                          <div className="flex items-center gap-2"><Clock className="h-4 w-4 text-accent" /> {session.timeRange}</div>
                          <div className="flex items-center gap-2"><MapPin className="h-4 w-4 text-accent" /> {session.location}</div>
                        </div>
                      </div>

                      <div className="hidden sm:flex flex-col items-center gap-2 bg-muted/5 p-3 rounded-2xl border border-primary/5">
                        <div className="relative h-16 w-16 opacity-80 group-hover:opacity-100 transition-opacity">
                          <Image 
                            src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(session.link || '')}`}
                            alt="QR"
                            fill
                            className="object-contain p-1"
                            unoptimized
                          />
                        </div>
                        <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Scan Pass</span>
                      </div>
                    </div>
                  </div>
                )) : (
                  <div className="text-center py-20 bg-white rounded-[2.5rem] border border-dashed border-primary/20">
                    <p className="text-muted-foreground font-bold uppercase tracking-widest text-[16px] text-center">No events scheduled for this month.</p>
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}
