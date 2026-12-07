'use client';

import { useState, useEffect, useCallback } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar, MessageSquare, Plus, Trash2, Lock, LogOut, Clock, MapPin, CheckCircle2, Settings, Save, FileText, Upload, Pencil, BarChart3, Users, ShieldCheck, Download, Eye, EyeOff, RefreshCw, Home } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import type { SessionItem, InquiryItem, SiteSettings } from '@/lib/site-data';

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState('home');
  const [authenticated, setAuthenticated] = useState<boolean | null>(null);
  const [username, setUsername] = useState('Reelux');
  const [userRole, setUserRole] = useState('Super Admin');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [sessions, setSessions] = useState<SessionItem[]>([]);
  const [inquiries, setInquiries] = useState<InquiryItem[]>([]);
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [settingsSaved, setSettingsSaved] = useState(false);
  const [pages, setPages] = useState<Record<string, { title: string; subtitle: string; description: string; imageUrl: string }>>({});
  const [selectedPage, setSelectedPage] = useState('about');
  const [pagesSaved, setPagesSaved] = useState(false);
  const [servicesList, setServicesList] = useState<{ id: string; title: string; category: string; description: string; imageUrl: string }[]>([]);
  const [newService, setNewService] = useState({ title: '', category: 'Holistic Therapy', description: '', imageUrl: '' });
  const [editingService, setEditingService] = useState<{ id: string; title: string; category: string; description: string; imageUrl: string } | null>(null);
  const [teamList, setTeamList] = useState<{ id: string; name: string; role: string; bio: string; imageUrl: string; website?: string }[]>([]);
  const [newMember, setNewMember] = useState({ name: '', role: 'Specialist', bio: '', imageUrl: '', website: '' });
  const [editingMember, setEditingMember] = useState<{ id: string; name: string; role: string; bio: string; imageUrl: string; website?: string } | null>(null);
  const [staffUsers, setStaffUsers] = useState([
    { id: 'u-1', name: 'Reelux', email: 'info.reelux@gmail.com', role: 'Super Admin', status: 'Active', password: '' },
    { id: 'u-2', name: 'VHO Coordinator', email: 'support@varnadhaara.org', role: 'Support Agent', status: 'Active', password: '' },
  ]);
  const [loginUsers, setLoginUsers] = useState<{ id: string; name: string; role: string }[]>([
    { id: 'u-1', name: 'Reelux', role: 'Super Admin' },
    { id: 'u-2', name: 'VHO Coordinator', role: 'Support Agent' },
  ]);
  const [editingPassId, setEditingPassId] = useState<string | null>(null);
  const [revealedPassId, setRevealedPassId] = useState<string | null>(null);
  const [savedPassId, setSavedPassId] = useState<string | null>(null);
  const [newStaff, setNewStaff] = useState({ name: '', email: '', role: 'Editor', password: '' });
  const [auditLogs, setAuditLogs] = useState([
    { id: 'log-1', actor: 'Super Admin', action: 'Initialized VHO Admin Panel & GitHub CMS', time: 'Just now' },
  ]);
  const [galleryList, setGalleryList] = useState<{ id: string; section: string; caption: string; imageUrl: string }[]>([]);
  const [newGalleryItem, setNewGalleryItem] = useState({ section: 'gallery', caption: '', imageUrl: '' });
  const [testimonialsList, setTestimonialsList] = useState<{ id: string; name: string; rating: number; source: string; text: string }[]>([]);
  const [newTestimonial, setNewTestimonial] = useState({ name: '', rating: 5, source: 'Google Review', text: '' });
  const [blogsList, setBlogsList] = useState<{ id: string; title: string; summary: string; link: string; thumbnail?: string }[]>([]);
  const [newBlog, setNewBlog] = useState({ title: '', summary: '', link: 'https://vhomindlinekkd.blogspot.com', thumbnail: '' });
  const [editingBlog, setEditingBlog] = useState<{ id: string; title: string; summary: string; link: string; thumbnail?: string } | null>(null);
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(false);

  const [newSession, setNewSession] = useState({
    title: '',
    month: 'DEC',
    day: '20',
    year: '2026',
    time: '10:00 AM - 11:30 AM',
    location: 'VHO Holistic Center, Kakinada',
    category: 'Holistic Therapy',
    link: '/contact',
  });

  const [googleEvents, setGoogleEvents] = useState<SessionItem[]>([]);

  const fetchGoogleCalendar = useCallback(async () => {
    const CALENDAR_ID = (settings as any)?.googleCalendarId || 'vhomindlinekkd@gmail.com';
    const GOOGLE_API_KEY = (settings as any)?.googleCalendarApiKey || 'AIzaSyDmOWTD41TZo84LeVpktvyaBqMvE2BxCXM';
    const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
    try {
      const res = await fetch(
        `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(CALENDAR_ID)}/events?key=${GOOGLE_API_KEY}&singleEvents=true&orderBy=startTime`,
        { cache: 'no-store' }
      );
      if (!res.ok) return;
      const data = await res.json();
      const mapped: SessionItem[] = (data.items || []).map((item: any) => {
        const startStr = item.start?.dateTime || item.start?.date || '';
        const d = new Date(startStr);
        return {
          id: `gcal-${item.id}`,
          title: item.summary || 'VHO Event',
          month: isNaN(d.getTime()) ? 'DEC' : MONTHS[d.getMonth()],
          day: isNaN(d.getTime()) ? '01' : String(d.getDate()).padStart(2, '0'),
          year: isNaN(d.getTime()) ? '2026' : String(d.getFullYear()),
          time: item.start?.dateTime
            ? d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
            : 'All Day',
          location: item.location || 'VHO Holistic Center, Kakinada',
          category: 'Google Calendar',
          link: item.htmlLink || '/events',
        };
      });
      setGoogleEvents(mapped);
    } catch {
      // Ignore network errors
    }
  }, [settings]);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const [sessRes, inqRes, setRes, pagesRes, srvRes, teamRes, galRes, usrRes, revRes, blogRes] = await Promise.all([
        fetch('/api/sessions'),
        fetch('/api/inquiries'),
        fetch('/api/settings'),
        fetch('/api/pages'),
        fetch('/api/services'),
        fetch('/api/team'),
        fetch('/api/gallery'),
        fetch('/api/users'),
        fetch('/api/testimonials'),
        fetch('/api/blogs'),
      ]);
      if (sessRes.ok) {
        const sData = await sessRes.json();
        setSessions(sData.sessions || []);
      }
      if (inqRes.ok) {
        const iData = await inqRes.json();
        setInquiries(iData.inquiries || []);
      }
      if (setRes.ok) {
        const stData = await setRes.json();
        setSettings(stData.settings || null);
      }
      if (pagesRes.ok) {
        const pData = await pagesRes.json();
        setPages(pData.pages || {});
      }
      if (srvRes.ok) {
        const srData = await srvRes.json();
        setServicesList(srData.services || []);
      }
      if (teamRes.ok) {
        const tmData = await teamRes.json();
        setTeamList(tmData.team || []);
      }
      if (galRes.ok) {
        const gData = await galRes.json();
        setGalleryList(gData.gallery || []);
      }
      if (usrRes.ok) {
        const uData = await usrRes.json();
        setStaffUsers(uData.users || []);
      }
      if (revRes.ok) {
        const rData = await revRes.json();
        setTestimonialsList(rData.testimonials || []);
      }
      if (blogRes.ok) {
        const bData = await blogRes.json();
        setBlogsList(bData.customPosts || []);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetch('/api/users?public=1')
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d.users) && d.users.length > 0) setLoginUsers(d.users);
      })
      .catch(() => {});

    fetch('/api/admin/auth')
      .then((r) => r.json())
      .then((d) => {
        setAuthenticated(Boolean(d.authenticated));
        if (d.username) setUsername(d.username);
        if (d.role) setUserRole(d.role);
        if (d.authenticated) {
          fetchData();
          fetchGoogleCalendar();
        }
      })
      .catch(() => setAuthenticated(false));
  }, [fetchData, fetchGoogleCalendar]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    const res = await fetch('/api/admin/auth', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });
    if (res.ok) {
      const data = await res.json();
      setAuthenticated(true);
      if (data.username) setUsername(data.username);
      if (data.role) setUserRole(data.role);
      setPassword('');
      fetchData();
    } else {
      setAuthError('Invalid admin passcode. Please try again.');
    }
  };

  const handleLogout = async () => {
    await fetch('/api/admin/auth', { method: 'DELETE' });
    setAuthenticated(false);
  };

  const handleAddSession = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSession.title.trim()) return;
    const res = await fetch('/api/sessions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newSession),
    });
    if (res.ok) {
      setNewSession({ ...newSession, title: '' });
      fetchData();
    }
  };

  const handleDeleteSession = async (id: string) => {
    const res = await fetch(`/api/sessions?id=${encodeURIComponent(id)}`, { method: 'DELETE' });
    if (res.ok) fetchData();
  };

  const handleUpdateInquiryStatus = async (id: string, status: InquiryItem['status']) => {
    const res = await fetch('/api/inquiries', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status }),
    });
    if (res.ok) fetchData();
  };

  const handleDeleteInquiry = async (id: string) => {
    const res = await fetch(`/api/inquiries?id=${encodeURIComponent(id)}`, { method: 'DELETE' });
    if (res.ok) fetchData();
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    setSettingsSaved(false);
    const res = await fetch('/api/settings', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(settings),
    });
    if (res.ok) setSettingsSaved(true);
  };

  const handleSavePages = async (e: React.FormEvent) => {
    e.preventDefault();
    setPagesSaved(false);
    const res = await fetch('/api/pages', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(pages),
    });
    if (res.ok) setPagesSaved(true);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      const res = await fetch('/api/upload', { method: 'POST', body: formData });
      if (res.ok) {
        const { url } = await res.json();
        setPages((prev) => ({
          ...prev,
          [selectedPage]: { ...(prev[selectedPage] || { title: '', subtitle: '', description: '', imageUrl: '' }), imageUrl: url },
        }));
      }
    } finally {
      setUploading(false);
    }
  };

  if (authenticated === null) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-24 text-center text-muted-foreground font-bold">
          Checking admin session...
        </div>
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="container mx-auto px-4 py-20 flex justify-center">
          <Card className="w-full max-w-md shadow-xl border-primary/10">
            <CardHeader className="text-center space-y-2">
              <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <Lock className="h-6 w-6" />
              </div>
              <CardTitle className="text-2xl font-black uppercase text-primary">VHO Admin Panel</CardTitle>
              <CardDescription>Enter your admin passcode to manage sessions and inquiries.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleLogin} className="space-y-4">
                <Select value={username} onValueChange={setUsername}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose User" />
                  </SelectTrigger>
                  <SelectContent>
                    {loginUsers.map((lu) => (
                      <SelectItem key={lu.id} value={lu.name}>
                        {lu.name} ({lu.role})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Input
                  type="text"
                  placeholder="Or type Username / Email"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
                <Input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                {authError && <p className="text-sm text-red-600 font-semibold">{authError}</p>}
                <Button type="submit" className="w-full font-black uppercase tracking-wider">
                  Sign In
                </Button>
              </form>
            </CardContent>
          </Card>
        </main>
      </div>
    );
  }

  const newInquiriesCount = inquiries.filter((i) => i.status === 'new').length;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col lg:flex-row">
      <aside className="w-full lg:w-64 bg-primary text-primary-foreground p-6 flex flex-col justify-between shrink-0">
        <div className="space-y-6">
          <div>
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-amber-400">Control Center</span>
            <h1 className="text-xl font-black uppercase tracking-tight mt-1">VHO Admin</h1>
          </div>
          <nav className="space-y-1.5">
            {[
              { id: 'home', label: 'Admin Home', icon: Home },
              { id: 'sessions', label: `Sessions & Events (${sessions.length})`, icon: Calendar },
              { id: 'inquiries', label: `Inquiries (${inquiries.length})`, icon: MessageSquare },
              { id: 'settings', label: 'Site Settings', icon: Settings },
              { id: 'pages', label: 'All Pages & Images', icon: FileText },
              { id: 'services', label: `Services (${servicesList.length})`, icon: Plus },
              { id: 'team', label: `Team (${teamList.length})`, icon: Users },
              { id: 'testimonials', label: `Testimonials (${testimonialsList.length})`, icon: MessageSquare },
              { id: 'blogs', label: `Blogs (${blogsList.length})`, icon: FileText },
              { id: 'analytics', label: 'Analytics', icon: BarChart3 },
              { id: 'users', label: 'Users & RBAC', icon: Users },
              { id: 'security', label: 'Audit & Export', icon: ShieldCheck },
            ].filter((item) => userRole === 'Super Admin' || !['settings', 'users', 'security'].includes(item.id)).map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-colors text-left ${
                    isActive ? 'bg-white text-primary shadow-sm' : 'text-primary-foreground/80 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
        <div className="space-y-2 mt-6">
          {userRole === 'Super Admin' && (
            <Button
              variant="outline"
              onClick={async () => {
                const res = await fetch('/api/admin/reset', { method: 'POST' });
                if (res.ok) {
                  fetchData();
                }
              }}
              className="w-full font-bold text-xs bg-transparent border-white/30 text-white hover:bg-white/10"
            >
              Reset Control Center to Previous
            </Button>
          )}
          <Button variant="secondary" onClick={handleLogout} className="w-full font-bold">
            <LogOut className="h-4 w-4 mr-2" /> Sign Out
          </Button>
        </div>
      </aside>

      <main className="flex-1 p-4 sm:p-8 max-w-6xl mx-auto w-full space-y-6">
        <div className="bg-white/80 backdrop-blur border rounded-2xl p-5 shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h2 className="text-2xl font-black uppercase text-primary tracking-tight">Varnadhaara Management</h2>
            <p className="text-muted-foreground text-xs font-medium">
              Full-stack content, team, services, analytics &amp; GitHub CMS controls.
            </p>
          </div>
          <a href="/" target="_blank" rel="noreferrer" className="text-xs font-bold uppercase text-primary underline">
            View Live Site →
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardDescription className="uppercase font-bold text-xs">Upcoming Sessions</CardDescription>
              <CardTitle className="text-3xl font-black text-primary">{sessions.length}</CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription className="uppercase font-bold text-xs">Total Inquiries</CardDescription>
              <CardTitle className="text-3xl font-black text-primary">{inquiries.length}</CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription className="uppercase font-bold text-xs">New Inquiries</CardDescription>
              <CardTitle className="text-3xl font-black text-accent">{newInquiriesCount}</CardTitle>
            </CardHeader>
          </Card>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">

          <TabsContent value="home" className="space-y-6">
            <Card className="bg-primary text-primary-foreground border-none shadow-lg">
              <CardHeader>
                <CardTitle className="text-2xl font-black uppercase tracking-tight">
                  Welcome back, {username}
                </CardTitle>
                <CardDescription className="text-primary-foreground/80">
                  Role: {userRole} • Varnadhaara Health Organization Control Center
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-3">
                <Button variant="secondary" size="sm" className="font-bold" onClick={() => setActiveTab('sessions')}>
                  <Plus className="h-4 w-4 mr-1.5" /> Add Session
                </Button>
                <Button variant="secondary" size="sm" className="font-bold" onClick={() => setActiveTab('inquiries')}>
                  <MessageSquare className="h-4 w-4 mr-1.5" /> View Inquiries ({inquiries.length})
                </Button>
                <Button variant="secondary" size="sm" className="font-bold" onClick={() => setActiveTab('testimonials')}>
                  Testimonials ({testimonialsList.length})
                </Button>
                <Button variant="secondary" size="sm" className="font-bold" onClick={() => setActiveTab('team')}>
                  <Users className="h-4 w-4 mr-1.5" /> Manage Team ({teamList.length})
                </Button>
                {userRole === 'Super Admin' && (
                  <Button variant="secondary" size="sm" className="font-bold" onClick={() => setActiveTab('settings')}>
                    <Settings className="h-4 w-4 mr-1.5" /> Site Settings
                  </Button>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="sessions" className="space-y-6">
            <Card>
              <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <CardTitle className="text-lg font-black uppercase text-primary">Add New Session</CardTitle>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="font-bold text-xs"
                  onClick={() => {
                    fetchGoogleCalendar();
                    fetchData();
                  }}
                >
                  <RefreshCw className="h-3.5 w-3.5 mr-1.5" /> Sync from Google Calendar ({googleEvents.length})
                </Button>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleAddSession} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <Input
                    placeholder="Session Title"
                    value={newSession.title}
                    onChange={(e) => setNewSession({ ...newSession, title: e.target.value })}
                    className="sm:col-span-2"
                    required
                  />
                  <Select
                    value={newSession.month}
                    onValueChange={(v) => {
                      const maxDays = v === 'FEB' ? 28 : ['APR', 'JUN', 'SEP', 'NOV'].includes(v) ? 30 : 31;
                      const clampedDay = String(Math.min(Number(newSession.day) || 1, maxDays)).padStart(2, '0');
                      setNewSession({ ...newSession, month: v, day: clampedDay });
                    }}
                  >
                    <SelectTrigger><SelectValue placeholder="Month" /></SelectTrigger>
                    <SelectContent>
                      {['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'].map((m) => (
                        <SelectItem key={m} value={m}>{m}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Select value={newSession.day} onValueChange={(v) => setNewSession({ ...newSession, day: v })}>
                    <SelectTrigger><SelectValue placeholder="Day" /></SelectTrigger>
                    <SelectContent>
                      {Array.from(
                        { length: newSession.month === 'FEB' ? 28 : ['APR', 'JUN', 'SEP', 'NOV'].includes(newSession.month) ? 30 : 31 },
                        (_, i) => String(i + 1).padStart(2, '0')
                      ).map((d) => (
                        <SelectItem key={d} value={d}>{d}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Select value={newSession.time} onValueChange={(v) => setNewSession({ ...newSession, time: v })}>
                    <SelectTrigger><SelectValue placeholder="Time Range" /></SelectTrigger>
                    <SelectContent>
                      {[
                        '07:00 AM - 08:30 AM',
                        '09:00 AM - 10:30 AM',
                        '10:00 AM - 11:30 AM',
                        '11:00 AM - 01:00 PM',
                        '02:00 PM - 03:30 PM',
                        '04:00 PM - 05:30 PM',
                        '05:30 PM - 07:00 PM',
                      ].map((t) => (
                        <SelectItem key={t} value={t}>{t}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Input
                    placeholder="Location"
                    value={newSession.location}
                    onChange={(e) => setNewSession({ ...newSession, location: e.target.value })}
                    required
                  />
                  <Input
                    placeholder="Category"
                    value={newSession.category}
                    onChange={(e) => setNewSession({ ...newSession, category: e.target.value })}
                  />
                  <Button type="submit" className="font-black uppercase">
                    <Plus className="h-4 w-4 mr-2" /> Add Session
                  </Button>
                </form>
              </CardContent>
            </Card>

            <div className="space-y-3">
              {googleEvents.length > 0 && (
                <div className="space-y-2">
                  <p className="text-xs font-black uppercase text-muted-foreground tracking-wider">Live from Google Calendar ({googleEvents.length})</p>
                  {googleEvents.map((s) => (
                    <Card key={s.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 gap-4 border-primary/20 bg-primary/5">
                      <div className="flex items-center gap-4">
                        <div className="bg-accent text-accent-foreground rounded-xl w-14 h-14 flex flex-col items-center justify-center shrink-0">
                          <span className="text-[10px] font-black uppercase">{s.month}</span>
                          <span className="text-xl font-black leading-none">{s.day}</span>
                        </div>
                        <div>
                          <h3 className="font-black text-primary uppercase">{s.title} <Badge variant="secondary" className="ml-2 text-[10px]">Google Calendar</Badge></h3>
                          <div className="flex flex-wrap gap-3 text-xs text-muted-foreground font-semibold mt-1">
                            <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {s.time}</span>
                            <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> {s.location}</span>
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              )}
              {sessions.length > 0 && sessions.map((s) => (
                  <Card key={s.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 gap-4">
                    <div className="flex items-center gap-4">
                      <div className="bg-primary text-white rounded-xl w-14 h-14 flex flex-col items-center justify-center shrink-0">
                        <span className="text-[10px] font-black uppercase">{s.month}</span>
                        <span className="text-xl font-black leading-none">{s.day}</span>
                      </div>
                      <div>
                        <h3 className="font-black text-primary uppercase">{s.title}</h3>
                        <div className="flex flex-wrap gap-3 text-xs text-muted-foreground font-semibold mt-1">
                          <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {s.time}</span>
                          <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> {s.location}</span>
                        </div>
                      </div>
                    </div>
                    <Button variant="destructive" size="sm" onClick={() => handleDeleteSession(s.id)} aria-label={`Delete ${s.title}`}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </Card>
                ))}
            </div>
          </TabsContent>

          <TabsContent value="inquiries" className="space-y-4">
            {inquiries.length === 0 ? (
              <Card className="p-8 text-center text-muted-foreground">No inquiries received yet.</Card>
            ) : (
              inquiries.map((inq) => (
                <Card key={inq.id} className="p-5 space-y-3">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-black text-primary">{inq.name}</h3>
                        <Badge variant={inq.status === 'new' ? 'default' : 'secondary'} className="uppercase text-[10px]">
                          {inq.status}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground font-semibold">
                        {inq.phone} {inq.email ? `• ${inq.email}` : ''} • Service: {inq.service}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Select value={inq.status} onValueChange={(v) => handleUpdateInquiryStatus(inq.id, v as InquiryItem['status'])}>
                        <SelectTrigger className="w-[130px] h-8 text-xs font-bold">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="new">New</SelectItem>
                          <SelectItem value="contacted">Contacted</SelectItem>
                          <SelectItem value="resolved">Resolved</SelectItem>
                        </SelectContent>
                      </Select>
                      <Button variant="ghost" size="icon" onClick={() => handleDeleteInquiry(inq.id)} aria-label={`Delete inquiry from ${inq.name}`}>
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  </div>
                  {inq.message && <p className="text-sm text-foreground/80 bg-muted/30 p-3 rounded-lg">{inq.message}</p>}
                  <div className="flex items-center gap-1 text-[11px] text-muted-foreground">
                    <CheckCircle2 className="h-3 w-3" /> Received {new Date(inq.createdAt).toLocaleString()}
                  </div>
                </Card>
              ))
            )}
          </TabsContent>

          <TabsContent value="settings">
            {settings && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg font-black uppercase text-primary">Website Content &amp; Settings</CardTitle>
                  <CardDescription>Update your organization details, hero text, contact info, and social links.</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSaveSettings} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-bold uppercase text-muted-foreground">Organization Name</label>
                      <Input value={settings.orgName} onChange={(e) => setSettings({ ...settings, orgName: e.target.value })} />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold uppercase text-muted-foreground">WhatsApp Number</label>
                      <Input value={settings.whatsappNumber} onChange={(e) => setSettings({ ...settings, whatsappNumber: e.target.value })} />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold uppercase text-muted-foreground">Contact Email</label>
                      <Input value={settings.email} onChange={(e) => setSettings({ ...settings, email: e.target.value })} />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold uppercase text-muted-foreground">Address</label>
                      <Input value={settings.address} onChange={(e) => setSettings({ ...settings, address: e.target.value })} />
                    </div>
                    <div className="space-y-1 sm:col-span-2">
                      <label className="text-xs font-bold uppercase text-muted-foreground">Tagline</label>
                      <Input value={settings.tagline} onChange={(e) => setSettings({ ...settings, tagline: e.target.value })} />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold uppercase text-muted-foreground">Hero Title</label>
                      <Input value={settings.heroTitle} onChange={(e) => setSettings({ ...settings, heroTitle: e.target.value })} />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold uppercase text-muted-foreground">Hero Accent</label>
                      <Input value={settings.heroAccent} onChange={(e) => setSettings({ ...settings, heroAccent: e.target.value })} />
                    </div>
                    <div className="space-y-1 sm:col-span-2">
                      <label className="text-xs font-bold uppercase text-muted-foreground">Hero Description</label>
                      <Input value={settings.heroDescription} onChange={(e) => setSettings({ ...settings, heroDescription: e.target.value })} />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold uppercase text-muted-foreground">Facebook URL</label>
                      <Input value={settings.facebookUrl} onChange={(e) => setSettings({ ...settings, facebookUrl: e.target.value })} />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold uppercase text-muted-foreground">Instagram URL</label>
                      <Input value={settings.instagramUrl} onChange={(e) => setSettings({ ...settings, instagramUrl: e.target.value })} />
                    </div>
                    <div className="space-y-1 sm:col-span-2">
                      <label className="text-xs font-bold uppercase text-muted-foreground">YouTube URL</label>
                      <Input value={settings.youtubeUrl} onChange={(e) => setSettings({ ...settings, youtubeUrl: e.target.value })} />
                    </div>
                    <div className="space-y-1 sm:col-span-2">
                      <label className="text-xs font-bold uppercase text-muted-foreground">Google Blogger URL (for /news Blogs)</label>
                      <Input placeholder="https://yourblog.blogspot.com" value={(settings as any).bloggerUrl || ''} onChange={(e) => setSettings({ ...settings, bloggerUrl: e.target.value } as any)} />
                    </div>
                    <div className="space-y-1 sm:col-span-2">
                      <label className="text-xs font-bold uppercase text-muted-foreground">Google Calendar ID or Public ICS URL (for Sessions Sync)</label>
                      <Input placeholder="e.g. vhomindlinekkd@gmail.com or https://calendar.google.com/calendar/ical/.../basic.ics" value={(settings as any).googleCalendarId || ''} onChange={(e) => setSettings({ ...settings, googleCalendarId: e.target.value } as any)} />
                    </div>
                    <div className="space-y-1 sm:col-span-2">
                      <label className="text-xs font-bold uppercase text-muted-foreground">Google Calendar API Key</label>
                      <Input placeholder="AIzaSy..." value={(settings as any).googleCalendarApiKey || ''} onChange={(e) => setSettings({ ...settings, googleCalendarApiKey: e.target.value } as any)} />
                    </div>
                    <div className="space-y-2 sm:col-span-2 border rounded-xl p-4 bg-muted/20">
                      <label className="text-xs font-bold uppercase text-muted-foreground block">Website Favicon (.ico or .png)</label>
                      <div className="flex items-center gap-4">
                        <img src="/icon.png" alt="Current Favicon" className="h-10 w-10 rounded border bg-white object-contain p-1" />
                        <label className="inline-flex items-center px-4 py-2 rounded-md bg-secondary text-secondary-foreground text-xs font-bold uppercase cursor-pointer hover:opacity-90">
                          <Upload className="h-4 w-4 mr-2" /> Change Favicon
                          <input
                            type="file"
                            accept=".ico,image/png,image/x-icon"
                            className="hidden"
                            onChange={async (e) => {
                              const file = e.target.files?.[0];
                              if (!file) return;
                              const fd = new FormData();
                              fd.append('file', file);
                              const res = await fetch('/api/favicon', { method: 'POST', body: fd });
                              if (res.ok) setSettingsSaved(true);
                            }}
                          />
                        </label>
                      </div>
                    </div>
                    <div className="sm:col-span-2 flex items-center gap-4 pt-2">
                      <Button type="submit" className="font-black uppercase">
                        <Save className="h-4 w-4 mr-2" /> Save Settings
                      </Button>
                      {settingsSaved && <span className="text-sm font-bold text-green-600">Settings saved!</span>}
                    </div>
                  </form>
                </CardContent>
              </Card>
            )}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="text-lg font-black uppercase text-primary">Gallery &amp; Home Carousel Images</CardTitle>
                <CardDescription>Upload and manage photos for the Home Hero Carousel and Visual Diary Gallery.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    const res = await fetch('/api/gallery', {
                      method: 'POST',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify(newGalleryItem),
                    });
                    if (res.ok) {
                      setNewGalleryItem({ section: 'gallery', caption: '', imageUrl: '' });
                      fetchData();
                    }
                  }}
                  className="grid grid-cols-1 sm:grid-cols-3 gap-3"
                >
                  <Select value={newGalleryItem.section} onValueChange={(v) => setNewGalleryItem({ ...newGalleryItem, section: v })}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="gallery">Gallery / Visual Diary</SelectItem>
                      <SelectItem value="hero">Home Hero Carousel</SelectItem>
                    </SelectContent>
                  </Select>
                  <Input placeholder="Caption (e.g. VHO Event)" value={newGalleryItem.caption} onChange={(e) => setNewGalleryItem({ ...newGalleryItem, caption: e.target.value })} />
                  <div className="flex gap-2 items-center">
                    <Input placeholder="Image URL" value={newGalleryItem.imageUrl} onChange={(e) => setNewGalleryItem({ ...newGalleryItem, imageUrl: e.target.value })} required />
                    {newGalleryItem.imageUrl && (
                      <img src={newGalleryItem.imageUrl} alt="Preview" className="h-9 w-12 object-cover rounded border shrink-0 bg-muted" />
                    )}
                    <label className="inline-flex items-center px-3 h-9 rounded-md bg-secondary text-secondary-foreground text-xs font-bold cursor-pointer shrink-0">
                      <Upload className="h-4 w-4" />
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={async (e) => {
                          const file = e.target.files?.[0];
                          if (!file) return;
                          const fd = new FormData();
                          fd.append('file', file);
                          const r = await fetch('/api/upload', { method: 'POST', body: fd });
                          if (r.ok) {
                            const { url } = await r.json();
                            setNewGalleryItem((prev) => ({ ...prev, imageUrl: url }));
                          }
                        }}
                      />
                    </label>
                  </div>
                  <Button type="submit" className="font-black uppercase sm:col-span-3">
                    <Plus className="h-4 w-4 mr-2" /> Add Photo
                  </Button>
                </form>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {galleryList.map((g) => (
                    <div key={g.id} className="relative border rounded-xl overflow-hidden bg-white p-2 space-y-1">
                      <img src={g.imageUrl} alt={g.caption} className="h-24 w-full object-cover rounded-lg" />
                      <p className="text-[11px] font-bold truncate">{g.section === 'hero' ? 'Hero' : 'Gallery'}: {g.caption}</p>
                      <div className="flex gap-1">
                        <Input
                          value={g.imageUrl}
                          onChange={(e) => {
                            const val = e.target.value;
                            setGalleryList((prev) => prev.map((item) => (item.id === g.id ? { ...item, imageUrl: val } : item)));
                          }}
                          placeholder="Paste Image URL"
                          className="h-7 text-[11px] px-2"
                        />
                        <Button
                          type="button"
                          size="sm"
                          className="h-7 text-[11px] px-2 shrink-0"
                          onClick={async () => {
                            await fetch('/api/gallery', {
                              method: 'PUT',
                              headers: { 'Content-Type': 'application/json' },
                              body: JSON.stringify({ id: g.id, imageUrl: g.imageUrl }),
                            });
                            fetchData();
                          }}
                        >
                          <Save className="h-3 w-3" />
                        </Button>
                      </div>
                      <div className="flex gap-1">
                        <label className="flex-1 inline-flex items-center justify-center h-7 text-xs font-bold rounded-md bg-secondary text-secondary-foreground cursor-pointer hover:opacity-90">
                          <Upload className="h-3 w-3 mr-1" /> Replace
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={async (e) => {
                              const file = e.target.files?.[0];
                              if (!file) return;
                              const fd = new FormData();
                              fd.append('file', file);
                              const up = await fetch('/api/upload', { method: 'POST', body: fd });
                              if (up.ok) {
                                const { url } = await up.json();
                                await fetch('/api/gallery', {
                                  method: 'PUT',
                                  headers: { 'Content-Type': 'application/json' },
                                  body: JSON.stringify({ id: g.id, imageUrl: url }),
                                });
                                fetchData();
                              }
                            }}
                          />
                        </label>
                        <Button variant="destructive" size="sm" className="h-7 text-xs px-2" onClick={async () => { await fetch(`/api/gallery?id=${encodeURIComponent(g.id)}`, { method: 'DELETE' }); fetchData(); }}>
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="pages">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-black uppercase text-primary">All Pages Content &amp; Image Upload</CardTitle>
                <CardDescription>Select any page to edit its title, subtitle, description, and upload images.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex flex-wrap gap-2">
                  {(['about', 'services', 'team', 'news', 'contact'] as const).map((key) => (
                    <Button
                      key={key}
                      type="button"
                      variant={selectedPage === key ? 'default' : 'outline'}
                      onClick={() => { setSelectedPage(key); setPagesSaved(false); }}
                      className="uppercase font-bold text-xs"
                    >
                      /{key}
                    </Button>
                  ))}
                </div>

                {pages[selectedPage] && (
                  <form onSubmit={handleSavePages} className="space-y-4">
                    <div className="space-y-1">
                      <label className="text-xs font-bold uppercase text-muted-foreground">Page Title</label>
                      <Input
                        value={pages[selectedPage].title}
                        onChange={(e) => setPages({ ...pages, [selectedPage]: { ...pages[selectedPage], title: e.target.value } })}
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold uppercase text-muted-foreground">Subtitle</label>
                      <Input
                        value={pages[selectedPage].subtitle}
                        onChange={(e) => setPages({ ...pages, [selectedPage]: { ...pages[selectedPage], subtitle: e.target.value } })}
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold uppercase text-muted-foreground">Description</label>
                      <Input
                        value={pages[selectedPage].description}
                        onChange={(e) => setPages({ ...pages, [selectedPage]: { ...pages[selectedPage], description: e.target.value } })}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase text-muted-foreground">Page Image (Upload or URL)</label>
                      <div className="flex flex-col sm:flex-row gap-3">
                        <Input
                          placeholder="/uploads/image.jpg"
                          value={pages[selectedPage].imageUrl}
                          onChange={(e) => setPages({ ...pages, [selectedPage]: { ...pages[selectedPage], imageUrl: e.target.value } })}
                        />
                        <label className="inline-flex items-center justify-center px-4 py-2 rounded-md bg-secondary text-secondary-foreground font-bold text-xs uppercase cursor-pointer hover:opacity-90 shrink-0">
                          <Upload className="h-4 w-4 mr-2" /> {uploading ? 'Uploading...' : 'Upload Image'}
                          <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} disabled={uploading} />
                        </label>
                      </div>
                      {pages[selectedPage].imageUrl && (
                        <img src={pages[selectedPage].imageUrl} alt={selectedPage} className="h-32 rounded-xl object-cover border mt-2" />
                      )}
                    </div>
                    <div className="flex items-center gap-4 pt-2">
                      <Button type="submit" className="font-black uppercase">
                        <Save className="h-4 w-4 mr-2" /> Save Page Content
                      </Button>
                      {pagesSaved && <span className="text-sm font-bold text-green-600">Page content saved!</span>}
                    </div>
                  </form>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="services" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-black uppercase text-primary">Add Service</CardTitle>
              </CardHeader>
              <CardContent>
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    const res = await fetch('/api/services', {
                      method: 'POST',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify(newService),
                    });
                    if (res.ok) {
                      setNewService({ title: '', category: 'Holistic Therapy', description: '', imageUrl: '' });
                      fetchData();
                    }
                  }}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                >
                  <Input placeholder="Service Title" value={newService.title} onChange={(e) => setNewService({ ...newService, title: e.target.value })} required />
                  <Input placeholder="Category" value={newService.category} onChange={(e) => setNewService({ ...newService, category: e.target.value })} />
                  <Input placeholder="Description" value={newService.description} onChange={(e) => setNewService({ ...newService, description: e.target.value })} className="sm:col-span-2" />
                  <Button type="submit" className="font-black uppercase sm:col-span-2">
                    <Plus className="h-4 w-4 mr-2" /> Add Service
                  </Button>
                </form>
              </CardContent>
            </Card>
            <div className="space-y-3">
              {servicesList.map((srv) => (
                <Card key={srv.id} className="p-4">
                  {editingService?.id === srv.id ? (
                    <form
                      onSubmit={async (e) => {
                        e.preventDefault();
                        const res = await fetch('/api/services', {
                          method: 'PUT',
                          headers: { 'Content-Type': 'application/json' },
                          body: JSON.stringify(editingService),
                        });
                        if (res.ok) {
                          setEditingService(null);
                          fetchData();
                        }
                      }}
                      className="grid grid-cols-1 sm:grid-cols-2 gap-3"
                    >
                      <Input value={editingService.title} onChange={(e) => setEditingService({ ...editingService, title: e.target.value })} placeholder="Title" required />
                      <Input value={editingService.category} onChange={(e) => setEditingService({ ...editingService, category: e.target.value })} placeholder="Category" />
                      <Input value={editingService.description} onChange={(e) => setEditingService({ ...editingService, description: e.target.value })} placeholder="Description" className="sm:col-span-2" />
                      <div className="flex gap-2 sm:col-span-2">
                        <Button type="submit" size="sm" className="font-bold"><Save className="h-4 w-4 mr-1" /> Save</Button>
                        <Button type="button" size="sm" variant="outline" onClick={() => setEditingService(null)}>Cancel</Button>
                      </div>
                    </form>
                  ) : (
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <h3 className="font-black text-primary uppercase">{srv.title}</h3>
                        <p className="text-xs text-muted-foreground">{srv.category} • {srv.description}</p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <Button variant="outline" size="sm" onClick={() => setEditingService(srv)} aria-label={`Edit ${srv.title}`}>
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button variant="destructive" size="sm" onClick={async () => { await fetch(`/api/services?id=${encodeURIComponent(srv.id)}`, { method: 'DELETE' }); fetchData(); }} aria-label={`Delete ${srv.title}`}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  )}
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="team" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-black uppercase text-primary">Add Team Member</CardTitle>
              </CardHeader>
              <CardContent>
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    const res = await fetch('/api/team', {
                      method: 'POST',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify(newMember),
                    });
                    if (res.ok) {
                      setNewMember({ name: '', role: 'Specialist', bio: '', imageUrl: '', website: '' });
                      fetchData();
                    }
                  }}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                >
                  <Input placeholder="Full Name" value={newMember.name} onChange={(e) => setNewMember({ ...newMember, name: e.target.value })} required />
                  <Input placeholder="Role / Title" value={newMember.role} onChange={(e) => setNewMember({ ...newMember, role: e.target.value })} />
                  <Input placeholder="Short Bio" value={newMember.bio} onChange={(e) => setNewMember({ ...newMember, bio: e.target.value })} />
                  <Input placeholder="Portfolio / Website URL" value={newMember.website} onChange={(e) => setNewMember({ ...newMember, website: e.target.value })} />
                  <Button type="submit" className="font-black uppercase sm:col-span-2">
                    <Plus className="h-4 w-4 mr-2" /> Add Team Member
                  </Button>
                </form>
              </CardContent>
            </Card>
            <div className="space-y-3">
              {teamList.map((m) => (
                <Card key={m.id} className="p-4">
                  {editingMember?.id === m.id ? (
                    <form
                      onSubmit={async (e) => {
                        e.preventDefault();
                        const res = await fetch('/api/team', {
                          method: 'PUT',
                          headers: { 'Content-Type': 'application/json' },
                          body: JSON.stringify(editingMember),
                        });
                        if (res.ok) {
                          setEditingMember(null);
                          fetchData();
                        }
                      }}
                      className="grid grid-cols-1 sm:grid-cols-2 gap-3"
                    >
                      <Input value={editingMember.name} onChange={(e) => setEditingMember({ ...editingMember, name: e.target.value })} placeholder="Name" required />
                      <Input value={editingMember.role} onChange={(e) => setEditingMember({ ...editingMember, role: e.target.value })} placeholder="Role" />
                      <Input value={editingMember.bio} onChange={(e) => setEditingMember({ ...editingMember, bio: e.target.value })} placeholder="Bio" />
                      <Input value={editingMember.website || ''} onChange={(e) => setEditingMember({ ...editingMember, website: e.target.value })} placeholder="Portfolio / Website URL" />
                      <div className="flex gap-2 sm:col-span-2">
                        <Input value={editingMember.imageUrl || ''} onChange={(e) => setEditingMember({ ...editingMember, imageUrl: e.target.value })} placeholder="Photo URL" />
                        <label className="inline-flex items-center px-3 rounded-md bg-secondary text-secondary-foreground text-xs font-bold cursor-pointer shrink-0">
                          <Upload className="h-4 w-4 mr-1" /> Photo
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={async (e) => {
                              const file = e.target.files?.[0];
                              if (!file) return;
                              const fd = new FormData();
                              fd.append('file', file);
                              const r = await fetch('/api/upload', { method: 'POST', body: fd });
                              if (r.ok) {
                                const { url } = await r.json();
                                setEditingMember((prev) => (prev ? { ...prev, imageUrl: url } : prev));
                              }
                            }}
                          />
                        </label>
                      </div>
                      <div className="flex gap-2 sm:col-span-2">
                        <Button type="submit" size="sm" className="font-bold"><Save className="h-4 w-4 mr-1" /> Save</Button>
                        <Button type="button" size="sm" variant="outline" onClick={() => setEditingMember(null)}>Cancel</Button>
                      </div>
                    </form>
                  ) : (
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <h3 className="font-black text-primary uppercase">{m.name}</h3>
                        <p className="text-xs text-muted-foreground">{m.role} • {m.bio}</p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <Button variant="outline" size="sm" onClick={() => setEditingMember(m)} aria-label={`Edit ${m.name}`}>
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button variant="destructive" size="sm" onClick={async () => { await fetch(`/api/team?id=${encodeURIComponent(m.id)}`, { method: 'DELETE' }); fetchData(); }} aria-label={`Delete ${m.name}`}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  )}
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="testimonials" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-black uppercase text-primary">Add Client Testimonial / Google Review</CardTitle>
                <CardDescription>Displayed on the public home page alongside your Google Maps Reviews link.</CardDescription>
              </CardHeader>
              <CardContent>
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    const res = await fetch('/api/testimonials', {
                      method: 'POST',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify(newTestimonial),
                    });
                    if (res.ok) {
                      setNewTestimonial({ name: '', rating: 5, source: 'Google Review', text: '' });
                      fetchData();
                    }
                  }}
                  className="grid grid-cols-1 sm:grid-cols-3 gap-4"
                >
                  <Input placeholder="Reviewer Name" value={newTestimonial.name} onChange={(e) => setNewTestimonial({ ...newTestimonial, name: e.target.value })} required />
                  <Input placeholder="Source (e.g. Google Review)" value={newTestimonial.source} onChange={(e) => setNewTestimonial({ ...newTestimonial, source: e.target.value })} />
                  <Select value={String(newTestimonial.rating)} onValueChange={(v) => setNewTestimonial({ ...newTestimonial, rating: Number(v) })}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {[5, 4, 3, 2, 1].map((r) => (
                        <SelectItem key={r} value={String(r)}>{r} Stars</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Input placeholder="Review / Testimonial Text" value={newTestimonial.text} onChange={(e) => setNewTestimonial({ ...newTestimonial, text: e.target.value })} className="sm:col-span-3" required />
                  <Button type="submit" className="font-black uppercase sm:col-span-3">
                    <Plus className="h-4 w-4 mr-2" /> Add Review
                  </Button>
                </form>
              </CardContent>
            </Card>
            <div className="space-y-3">
              {testimonialsList.map((rev) => (
                <Card key={rev.id} className="p-4 flex items-start justify-between gap-4">
                  <div>
                    <p className="font-black text-primary uppercase text-sm">{rev.name} <Badge variant="secondary" className="ml-2 text-[10px]">{rev.rating}★ • {rev.source}</Badge></p>
                    <p className="text-xs text-muted-foreground mt-1">{rev.text}</p>
                  </div>
                  <Button variant="destructive" size="sm" onClick={async () => { await fetch(`/api/testimonials?id=${encodeURIComponent(rev.id)}`, { method: 'DELETE' }); fetchData(); }}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="blogs" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-black uppercase text-primary">Manage Blogs (/news)</CardTitle>
                <CardDescription>Add, edit, or delete blog posts shown alongside your Google Blogger feed.</CardDescription>
              </CardHeader>
              <CardContent>
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    const res = await fetch('/api/blogs', {
                      method: 'POST',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify(newBlog),
                    });
                    if (res.ok) {
                      setNewBlog({ title: '', summary: '', link: 'https://vhomindlinekkd.blogspot.com', thumbnail: '' });
                      fetchData();
                    }
                  }}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                >
                  <Input placeholder="Blog Title" value={newBlog.title} onChange={(e) => setNewBlog({ ...newBlog, title: e.target.value })} required />
                  <Input placeholder="Article URL" value={newBlog.link} onChange={(e) => setNewBlog({ ...newBlog, link: e.target.value })} />
                  <Input placeholder="Summary" value={newBlog.summary} onChange={(e) => setNewBlog({ ...newBlog, summary: e.target.value })} className="sm:col-span-2" />
                  <div className="sm:col-span-2 flex flex-col sm:flex-row gap-2 items-start sm:items-center">
                    <Input placeholder="Image URL (or upload a file)" value={newBlog.thumbnail} onChange={(e) => setNewBlog({ ...newBlog, thumbnail: e.target.value })} className="flex-1" />
                    <label className="cursor-pointer inline-flex items-center gap-2 px-3 py-2 rounded-md border bg-muted hover:bg-muted/80 text-xs font-bold shrink-0">
                      <Upload className="h-4 w-4" /> Upload Image
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={async (e) => {
                          const f = e.target.files?.[0];
                          if (!f) return;
                          const fd = new FormData();
                          fd.append('file', f);
                          const r = await fetch('/api/upload', { method: 'POST', body: fd });
                          if (r.ok) {
                            const data = await r.json();
                            if (data?.url) setNewBlog({ ...newBlog, thumbnail: data.url });
                          }
                        }}
                      />
                    </label>
                    {newBlog.thumbnail && (
                      <img src={newBlog.thumbnail} alt="Preview" className="h-10 w-14 object-cover rounded border shrink-0" />
                    )}
                  </div>
                  <Button type="submit" className="font-black uppercase sm:col-span-2">
                    <Plus className="h-4 w-4 mr-2" /> Publish Blog Post
                  </Button>
                </form>
              </CardContent>
            </Card>
            <div className="space-y-3">
              {blogsList.map((b) => (
                <Card key={b.id} className="p-4">
                  {editingBlog?.id === b.id ? (
                    <form
                      onSubmit={async (e) => {
                        e.preventDefault();
                        const res = await fetch('/api/blogs', {
                          method: 'PUT',
                          headers: { 'Content-Type': 'application/json' },
                          body: JSON.stringify(editingBlog),
                        });
                        if (res.ok) {
                          setEditingBlog(null);
                          fetchData();
                        }
                      }}
                      className="grid grid-cols-1 sm:grid-cols-2 gap-3"
                    >
                      <Input value={editingBlog.title} onChange={(e) => setEditingBlog({ ...editingBlog, title: e.target.value })} placeholder="Title" required />
                      <Input value={editingBlog.link} onChange={(e) => setEditingBlog({ ...editingBlog, link: e.target.value })} placeholder="Article URL" />
                      <Input value={editingBlog.summary} onChange={(e) => setEditingBlog({ ...editingBlog, summary: e.target.value })} placeholder="Summary" className="sm:col-span-2" />
                      <div className="sm:col-span-2 flex flex-col sm:flex-row gap-2 items-start sm:items-center">
                        <Input value={editingBlog.thumbnail || ''} onChange={(e) => setEditingBlog({ ...editingBlog, thumbnail: e.target.value })} placeholder="Image URL (or upload)" className="flex-1" />
                        <label className="cursor-pointer inline-flex items-center gap-2 px-3 py-2 rounded-md border bg-muted hover:bg-muted/80 text-xs font-bold shrink-0">
                          <Upload className="h-4 w-4" /> Upload Image
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={async (e) => {
                              const f = e.target.files?.[0];
                              if (!f) return;
                              const fd = new FormData();
                              fd.append('file', f);
                              const r = await fetch('/api/upload', { method: 'POST', body: fd });
                              if (r.ok) {
                                const data = await r.json();
                                if (data?.url) setEditingBlog({ ...editingBlog, thumbnail: data.url });
                              }
                            }}
                          />
                        </label>
                      </div>
                      <div className="flex gap-2 sm:col-span-2">
                        <Button type="submit" size="sm" className="font-bold"><Save className="h-4 w-4 mr-1" /> Save</Button>
                        <Button type="button" size="sm" variant="outline" onClick={() => setEditingBlog(null)}>Cancel</Button>
                      </div>
                    </form>
                  ) : (
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3 min-w-0">
                        {b.thumbnail && (
                          <img src={b.thumbnail} alt={b.title} className="h-12 w-16 object-cover rounded border shrink-0" />
                        )}
                        <div className="min-w-0">
                          <h3 className="font-black text-primary uppercase truncate">{b.title}</h3>
                          <p className="text-xs text-muted-foreground line-clamp-2">{b.summary}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <Button variant="outline" size="sm" onClick={() => setEditingBlog(b)} aria-label={`Edit ${b.title}`}>
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button variant="destructive" size="sm" onClick={async () => { await fetch(`/api/blogs?id=${encodeURIComponent(b.id)}`, { method: 'DELETE' }); fetchData(); }} aria-label={`Delete ${b.title}`}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  )}
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-black uppercase text-primary">Platform Overview &amp; Trends</CardTitle>
                <CardDescription>Live breakdown of Sessions, Services, Team, and Inquiries.</CardDescription>
              </CardHeader>
              <CardContent className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={[
                      { name: 'Sessions', count: sessions.length },
                      { name: 'Services', count: servicesList.length },
                      { name: 'Team', count: teamList.length },
                      { name: 'Inquiries', count: inquiries.length },
                    ]}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis allowDecimals={false} />
                    <Tooltip />
                    <Bar dataKey="count" fill="#1e3a8a" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="users" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-black uppercase text-primary">User &amp; Role Management (RBAC)</CardTitle>
                <CardDescription>Assign roles (Super Admin, Editor, Support Agent, Viewer) to staff.</CardDescription>
              </CardHeader>
              <CardContent>
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    if (!newStaff.name || !newStaff.email) return;
                    const res = await fetch('/api/users', {
                      method: 'POST',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify(newStaff),
                    });
                    if (res.ok) {
                      setAuditLogs([{ id: `log-${Date.now()}`, actor: `${username} (${userRole})`, action: `Added staff ${newStaff.name} (${newStaff.role})`, time: new Date().toLocaleTimeString() }, ...auditLogs]);
                      setNewStaff({ name: '', email: '', role: 'Editor', password: '' });
                      fetchData();
                    }
                  }}
                  className="grid grid-cols-1 sm:grid-cols-5 gap-3 mb-6"
                >
                  <Input placeholder="Staff Name" value={newStaff.name} onChange={(e) => setNewStaff({ ...newStaff, name: e.target.value })} required />
                  <Input placeholder="Email" type="email" value={newStaff.email} onChange={(e) => setNewStaff({ ...newStaff, email: e.target.value })} required />
                  <Input placeholder="Password" type="password" value={newStaff.password} onChange={(e) => setNewStaff({ ...newStaff, password: e.target.value })} />
                  <Select value={newStaff.role} onValueChange={(v) => setNewStaff({ ...newStaff, role: v })}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Editor">Editor</SelectItem>
                      <SelectItem value="Support Agent">Support Agent</SelectItem>
                      <SelectItem value="Viewer">Viewer</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button type="submit" className="font-bold uppercase"><Plus className="h-4 w-4 mr-1" /> Add User</Button>
                </form>
                <div className="space-y-2">
                  {staffUsers.map((u) => (
                    <div key={u.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 border rounded-lg">
                      <div>
                        <p className="font-bold text-sm">{u.name} <Badge variant="secondary" className="ml-2 text-[10px]">{u.role}</Badge></p>
                        <p className="text-xs text-muted-foreground">{u.email} • {u.status}</p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        {userRole === 'Super Admin' && (
                          <>
                            <Input
                              type={revealedPassId === u.id ? 'text' : 'password'}
                              placeholder="Password"
                              value={u.password || ''}
                              onChange={(e) => {
                                setSavedPassId(null);
                                setStaffUsers(staffUsers.map((x) => (x.id === u.id ? { ...x, password: e.target.value } : x)));
                              }}
                              className="w-36 h-8 text-xs"
                            />
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8"
                              aria-label={revealedPassId === u.id ? 'Hide password' : 'Show password'}
                              title={revealedPassId === u.id ? 'Hide password' : 'Show password'}
                              onClick={() => setRevealedPassId(revealedPassId === u.id ? null : u.id)}
                            >
                              {revealedPassId === u.id ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                            </Button>
                            <Button
                              size="sm"
                              className="h-8 text-xs font-bold"
                              onClick={async () => {
                                const res = await fetch('/api/users', {
                                  method: 'PATCH',
                                  headers: { 'Content-Type': 'application/json' },
                                  body: JSON.stringify({ id: u.id, password: u.password }),
                                });
                                if (res.ok) {
                                  setSavedPassId(u.id);
                                  fetchData();
                                }
                              }}
                            >
                              Save
                            </Button>
                            {savedPassId === u.id && <span className="text-xs text-green-600 font-bold">Saved!</span>}
                          </>
                        )}
                        {u.role !== 'Super Admin' && userRole === 'Super Admin' && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={async () => {
                              await fetch(`/api/users?id=${encodeURIComponent(u.id)}`, { method: 'DELETE' });
                              fetchData();
                            }}
                          >
                            <Trash2 className="h-4 w-4 text-destructive" />
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="security" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-black uppercase text-primary">Backup &amp; Data Export</CardTitle>
                <CardDescription>Download a full JSON backup of all sessions, services, team, inquiries, and settings.</CardDescription>
              </CardHeader>
              <CardContent>
                <Button
                  type="button"
                  className="font-black uppercase"
                  onClick={() => {
                    const blob = new Blob([JSON.stringify({ sessions, services: servicesList, team: teamList, inquiries, settings, pages }, null, 2)], { type: 'application/json' });
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = `vho-backup-${new Date().toISOString().slice(0, 10)}.json`;
                    a.click();
                    URL.revokeObjectURL(url);
                  }}
                >
                  <Download className="h-4 w-4 mr-2" /> Export Full Backup (JSON)
                </Button>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-black uppercase text-primary">Security Audit Trail</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {auditLogs.map((log) => (
                  <div key={log.id} className="flex justify-between text-sm p-2 border-b last:border-0">
                    <span><strong>{log.actor}</strong>: {log.action}</span>
                    <span className="text-xs text-muted-foreground">{log.time}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
