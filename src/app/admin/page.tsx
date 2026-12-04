'use client';

import { useState, useEffect, useCallback } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar, MessageSquare, Plus, Trash2, Lock, LogOut, Clock, MapPin, CheckCircle2, Settings, Save, FileText, Upload } from 'lucide-react';
import type { SessionItem, InquiryItem, SiteSettings } from '@/lib/site-data';

export default function AdminPage() {
  const [authenticated, setAuthenticated] = useState<boolean | null>(null);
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
  const [teamList, setTeamList] = useState<{ id: string; name: string; role: string; bio: string; imageUrl: string }[]>([]);
  const [newMember, setNewMember] = useState({ name: '', role: 'Specialist', bio: '', imageUrl: '' });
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

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const [sessRes, inqRes, setRes, pagesRes, srvRes, teamRes] = await Promise.all([
        fetch('/api/sessions'),
        fetch('/api/inquiries'),
        fetch('/api/settings'),
        fetch('/api/pages'),
        fetch('/api/services'),
        fetch('/api/team'),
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
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetch('/api/admin/auth')
      .then((r) => r.json())
      .then((d) => {
        setAuthenticated(Boolean(d.authenticated));
        if (d.authenticated) fetchData();
      })
      .catch(() => setAuthenticated(false));
  }, [fetchData]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    const res = await fetch('/api/admin/auth', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password }),
    });
    if (res.ok) {
      setAuthenticated(true);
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
                <Input
                  type="password"
                  placeholder="Admin Passcode"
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
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container max-w-6xl mx-auto px-4 py-10 space-y-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-black uppercase text-primary tracking-tight">VHO Admin Panel</h1>
            <p className="text-muted-foreground text-sm font-medium">
              Manage upcoming sessions, events, and consultation inquiries.
            </p>
          </div>
          <Button variant="outline" onClick={handleLogout} className="font-bold">
            <LogOut className="h-4 w-4 mr-2" /> Sign Out
          </Button>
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

        <Tabs defaultValue="sessions" className="space-y-6">
          <TabsList>
            <TabsTrigger value="sessions" className="font-bold">
              <Calendar className="h-4 w-4 mr-2" /> Sessions & Events
            </TabsTrigger>
            <TabsTrigger value="inquiries" className="font-bold">
              <MessageSquare className="h-4 w-4 mr-2" /> Inquiries ({inquiries.length})
            </TabsTrigger>
            <TabsTrigger value="settings" className="font-bold">
              <Settings className="h-4 w-4 mr-2" /> Site Settings
            </TabsTrigger>
            <TabsTrigger value="pages" className="font-bold">
              <FileText className="h-4 w-4 mr-2" /> All Pages &amp; Images
            </TabsTrigger>
            <TabsTrigger value="services" className="font-bold">
              Services ({servicesList.length})
            </TabsTrigger>
            <TabsTrigger value="team" className="font-bold">
              Team ({teamList.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="sessions" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-black uppercase text-primary">Add New Session</CardTitle>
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
                  <Input
                    placeholder="Month (e.g. DEC)"
                    value={newSession.month}
                    onChange={(e) => setNewSession({ ...newSession, month: e.target.value })}
                    maxLength={3}
                    required
                  />
                  <Input
                    placeholder="Day (e.g. 20)"
                    value={newSession.day}
                    onChange={(e) => setNewSession({ ...newSession, day: e.target.value })}
                    maxLength={2}
                    required
                  />
                  <Input
                    placeholder="Time Range"
                    value={newSession.time}
                    onChange={(e) => setNewSession({ ...newSession, time: e.target.value })}
                    required
                  />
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
              {loading && sessions.length === 0 ? (
                <p className="text-muted-foreground">Loading sessions...</p>
              ) : sessions.length === 0 ? (
                <Card className="p-8 text-center text-muted-foreground">No sessions scheduled yet.</Card>
              ) : (
                sessions.map((s) => (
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
                ))
              )}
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
                <Card key={srv.id} className="flex items-center justify-between p-4">
                  <div>
                    <h3 className="font-black text-primary uppercase">{srv.title}</h3>
                    <p className="text-xs text-muted-foreground">{srv.category} • {srv.description}</p>
                  </div>
                  <Button variant="destructive" size="sm" onClick={async () => { await fetch(`/api/services?id=${encodeURIComponent(srv.id)}`, { method: 'DELETE' }); fetchData(); }}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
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
                      setNewMember({ name: '', role: 'Specialist', bio: '', imageUrl: '' });
                      fetchData();
                    }
                  }}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                >
                  <Input placeholder="Full Name" value={newMember.name} onChange={(e) => setNewMember({ ...newMember, name: e.target.value })} required />
                  <Input placeholder="Role / Title" value={newMember.role} onChange={(e) => setNewMember({ ...newMember, role: e.target.value })} />
                  <Input placeholder="Short Bio" value={newMember.bio} onChange={(e) => setNewMember({ ...newMember, bio: e.target.value })} className="sm:col-span-2" />
                  <Button type="submit" className="font-black uppercase sm:col-span-2">
                    <Plus className="h-4 w-4 mr-2" /> Add Team Member
                  </Button>
                </form>
              </CardContent>
            </Card>
            <div className="space-y-3">
              {teamList.map((m) => (
                <Card key={m.id} className="flex items-center justify-between p-4">
                  <div>
                    <h3 className="font-black text-primary uppercase">{m.name}</h3>
                    <p className="text-xs text-muted-foreground">{m.role} • {m.bio}</p>
                  </div>
                  <Button variant="destructive" size="sm" onClick={async () => { await fetch(`/api/team?id=${encodeURIComponent(m.id)}`, { method: 'DELETE' }); fetchData(); }}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
