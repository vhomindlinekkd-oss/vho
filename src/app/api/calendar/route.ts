import { NextResponse } from 'next/server';
import { readSiteData, writeSiteData, SessionItem } from '@/lib/site-data';
import { getAdminSession } from '@/lib/admin-auth';

const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

function parseIcsEvents(icsText: string): SessionItem[] {
  const blocks = icsText.split('BEGIN:VEVENT').slice(1);
  const items: SessionItem[] = [];
  for (const block of blocks) {
    const summaryMatch = block.match(/SUMMARY:(.*)/);
    const dtStartMatch = block.match(/DTSTART[^:]*:(\d{4})(\d{2})(\d{2})(?:T(\d{2})(\d{2}))?/);
    const locationMatch = block.match(/LOCATION:(.*)/);
    if (!summaryMatch || !dtStartMatch) continue;
    const year = dtStartMatch[1];
    const monthIdx = Math.max(0, Math.min(11, parseInt(dtStartMatch[2], 10) - 1));
    const day = dtStartMatch[3];
    const hour = dtStartMatch[4] ? `${dtStartMatch[4]}:${dtStartMatch[5] || '00'}` : '10:00 AM';
    items.push({
      id: `gcal-${year}${dtStartMatch[2]}${day}-${items.length}`,
      title: summaryMatch[1].trim(),
      month: MONTHS[monthIdx],
      day,
      year,
      time: hour,
      location: locationMatch ? locationMatch[1].trim() : 'VHO Holistic Center, Kakinada',
      category: 'Google Calendar',
      link: '/events',
    });
  }
  return items;
}

export async function POST() {
  const session = await getAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const data = readSiteData() as any;
  const calInput = String(data.settings?.googleCalendarId || process.env.GOOGLE_CALENDAR_ID || 'vhomindlinekkd@gmail.com').trim();
  const apiKey = String(data.settings?.googleCalendarApiKey || process.env.GOOGLE_CALENDAR_API_KEY || '').trim();

  if (apiKey && !calInput.startsWith('http')) {
    try {
      const apiRes = await fetch(
        `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(calInput)}/events?key=${apiKey}&singleEvents=true&orderBy=startTime`,
        { cache: 'no-store' }
      );
      if (apiRes.ok) {
        const json = await apiRes.json();
        const calEvents: SessionItem[] = (json.items || []).map((item: any) => {
          const d = new Date(item.start?.dateTime || item.start?.date || '');
          return {
            id: `gcal-${item.id}`,
            title: item.summary || 'VHO Event',
            month: isNaN(d.getTime()) ? 'DEC' : MONTHS[d.getMonth()],
            day: isNaN(d.getTime()) ? '01' : String(d.getDate()).padStart(2, '0'),
            year: isNaN(d.getTime()) ? '2026' : String(d.getFullYear()),
            time: item.start?.dateTime ? d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }) : 'All Day',
            location: item.location || 'VHO Holistic Center, Kakinada',
            category: 'Google Calendar',
            link: item.htmlLink || '/events',
          };
        });
        const manual = (data.sessions || []).filter((s: SessionItem) => !s.id.startsWith('gcal-'));
        data.sessions = [...manual, ...calEvents];
        writeSiteData(data);
        return NextResponse.json({ synced: calEvents.length, sessions: data.sessions });
      }
    } catch {
      // Fallback to ICS below
    }
  }

  try {
    const icsUrl = calInput.startsWith('http')
      ? calInput
      : `https://calendar.google.com/calendar/ical/${encodeURIComponent(calInput)}/public/basic.ics`;
    const res = await fetch(icsUrl);
    if (!res.ok) {
      return NextResponse.json({ error: 'Could not fetch Google Calendar feed. Make sure the calendar is public.' }, { status: 400 });
    }
    const text = await res.text();
    const calEvents = parseIcsEvents(text);
    const manual = (data.sessions || []).filter((s: SessionItem) => !s.id.startsWith('gcal-'));
    data.sessions = [...manual, ...calEvents];
    writeSiteData(data);
    return NextResponse.json({ synced: calEvents.length, sessions: data.sessions });
  } catch {
    return NextResponse.json({ error: 'Failed to sync Google Calendar' }, { status: 500 });
  }
}
