
'use client';

import { useState, useEffect } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar
} from 'recharts';
import { Droplets, Thermometer, Waves, Info, MapPin, Activity, Navigation } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const gaugeData = [
  { time: '08:00', level: 12.4, inflow: 145 },
  { time: '10:00', level: 12.6, inflow: 152 },
  { time: '12:00', level: 13.1, inflow: 180 },
  { time: '14:00', level: 12.9, inflow: 165 },
  { time: '16:00', level: 12.5, inflow: 155 },
  { time: '18:00', level: 12.2, inflow: 140 },
  { time: '20:00', level: 12.0, inflow: 135 },
];

const stationPrecipitation = [
  { station: 'Nedumangad', rain: 4.5 },
  { station: 'Vamanapuram', rain: 12.2 },
  { station: 'Palode', rain: 8.4 },
  { station: 'Attingal', rain: 2.1 },
  { station: 'Kallar', rain: 15.6 },
];

export default function DashboardPage() {
  const [activeStation, setActiveStation] = useState('Vamanapuram Main');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-1">
               <Activity className="h-5 w-5 text-accent" />
               <h1 className="text-3xl font-headline font-black text-primary tracking-tight">Telemetry Dashboard</h1>
            </div>
            <p className="text-muted-foreground text-sm font-medium">Real-time monitoring of Vamanapuram River Basin Hydrometrics.</p>
          </div>
          
          <div className="flex items-center gap-3 bg-white p-3 rounded-xl shadow-sm border border-accent/20">
            <div className="bg-accent/10 p-2 rounded-lg">
               <MapPin className="h-4 w-4 text-primary" />
            </div>
            <Select value={activeStation} onValueChange={setActiveStation}>
              <SelectTrigger className="w-[220px] border-none shadow-none focus:ring-0 font-bold">
                <SelectValue placeholder="Monitoring Station" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Vamanapuram Main">Vamanapuram Main Gauge</SelectItem>
                <SelectItem value="Nedumangad Tower">Nedumangad AWS</SelectItem>
                <SelectItem value="Kallar Headworks">Kallar Headworks</SelectItem>
                <SelectItem value="Ayilam Station">Ayilam Gauging Station</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <StatCard icon={<Waves className="text-primary" />} label="Current Water Level" value="12.42 m" delta="+0.05m /hr" trend="up" />
          <StatCard icon={<Droplets className="text-accent" />} label="Flow Velocity" value="2.4 m/s" delta="-0.1m/s" trend="down" />
          <StatCard icon={<Thermometer className="text-orange-500" />} label="Amb. Temperature" value="28.4 °C" delta="stable" trend="neutral" />
          <StatCard icon={<Activity className="text-blue-400" />} label="Inflow Rate" value="145.2 m³/s" delta="+12% 24h" trend="up" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <Card className="shadow-lg border-none bg-white overflow-hidden rounded-2xl">
              <CardHeader className="border-b bg-primary/5 px-8 py-6">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-primary text-xl">Hydrological Profile</CardTitle>
                    <CardDescription>River level (m) and Inflow (m³/s) - Last 24 Hours</CardDescription>
                  </div>
                  <Tabs defaultValue="live" className="w-auto">
                    <TabsList className="bg-muted/50 p-1">
                      <TabsTrigger value="live" className="text-xs font-bold">LIVE</TabsTrigger>
                      <TabsTrigger value="hist" className="text-xs">HISTORY</TabsTrigger>
                    </TabsList>
                  </Tabs>
                </div>
              </CardHeader>
              <CardContent className="p-8">
                <div className="h-[400px] w-full">
                  {mounted ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={gaugeData}>
                        <defs>
                          <linearGradient id="colorLevel" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#296BA3" stopOpacity={0.2}/>
                            <stop offset="95%" stopColor="#296BA3" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                        <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{fill: '#888', fontSize: 12, fontWeight: 600}} />
                        <YAxis axisLine={false} tickLine={false} tick={{fill: '#888', fontSize: 12}} />
                        <Tooltip 
                          contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 25px rgba(0,0,0,0.1)' }}
                        />
                        <Area type="monotone" dataKey="level" stroke="#296BA3" strokeWidth={4} fillOpacity={1} fill="url(#colorLevel)" />
                        <Line type="monotone" dataKey="inflow" stroke="#3DD9D9" strokeWidth={3} />
                      </AreaChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="h-full w-full bg-muted animate-pulse rounded-xl" />
                  )}
                </div>
              </CardContent>
            </Card>

            <div className="grid md:grid-cols-2 gap-8">
               <Card className="shadow-md border-none bg-white rounded-2xl">
                <CardHeader>
                  <CardTitle className="text-lg text-primary">Station Rainfall (mm)</CardTitle>
                  <CardDescription>Cumulative precipitation across basin</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[250px] w-full">
                    {mounted ? (
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={stationPrecipitation}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                          <XAxis dataKey="station" axisLine={false} tickLine={false} tick={{fontSize: 10}} />
                          <YAxis axisLine={false} tickLine={false} tick={{fontSize: 10}} />
                          <Tooltip cursor={{fill: '#f8fafc'}} />
                          <Bar dataKey="rain" fill="#3DD9D9" radius={[4, 4, 0, 0]} barSize={24} />
                        </BarChart>
                      </ResponsiveContainer>
                    ) : (
                      <div className="h-full w-full bg-muted animate-pulse rounded-xl" />
                    )}
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-md border-none bg-primary text-primary-foreground rounded-2xl overflow-hidden relative">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                   <Navigation className="h-32 w-32 rotate-12" />
                </div>
                <CardHeader>
                  <CardTitle className="text-lg">Telemetry Status</CardTitle>
                  <CardDescription className="text-primary-foreground/60">Active Network Pulse</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex justify-between items-center">
                     <span className="text-sm font-medium">Nedumangad Hub</span>
                     <span className="flex items-center gap-2 text-xs font-bold text-accent"><span className="h-2 w-2 rounded-full bg-accent animate-pulse"></span> ONLINE</span>
                  </div>
                  <div className="flex justify-between items-center">
                     <span className="text-sm font-medium">Palode Node</span>
                     <span className="flex items-center gap-2 text-xs font-bold text-accent"><span className="h-2 w-2 rounded-full bg-accent animate-pulse"></span> ONLINE</span>
                  </div>
                  <div className="flex justify-between items-center">
                     <span className="text-sm font-medium">Attingal Gauge</span>
                     <span className="flex items-center gap-2 text-xs font-bold text-orange-400">LATENCY HIGH</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="space-y-6">
            <Card className="shadow-lg border-none bg-white rounded-2xl border-t-4 border-orange-500">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg flex items-center gap-2 text-primary font-bold">
                  <Info className="h-5 w-5 text-orange-500" />
                  Basin Alerts
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <AlertItem type="warning" title="Warning: Level Rise" time="45m ago" description="Vamanapuram Main Gauge exceeded Caution Level (12.2m). Monitoring discharge." />
                <AlertItem type="info" title="Station Update" time="4h ago" description="Palode Meteorological Station calibrated successfully. Data flow restored." />
                <AlertItem type="success" title="Basin Health" time="1 day ago" description="Water quality parameters for the Middle Basin returned to Grade A status." />
              </CardContent>
            </Card>

            <Card className="bg-accent text-accent-foreground shadow-lg border-none rounded-2xl">
              <CardHeader>
                <CardTitle className="text-primary font-bold">Precipitation Forecast</CardTitle>
                <CardDescription className="text-accent-foreground/70 italic">Next 48 Hours</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-5xl font-black mb-4">68%<span className="text-sm font-bold ml-2 opacity-60">PROBABILITY</span></div>
                <div className="flex items-center gap-4 text-sm font-medium">
                   <div className="bg-primary/10 px-3 py-1 rounded-full text-primary">Heavy Rain</div>
                   <div className="bg-primary/10 px-3 py-1 rounded-full text-primary">Basin Central</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}

function StatCard({ icon, label, value, delta, trend }: { icon: React.ReactNode, label: string, value: string, delta: string, trend: 'up' | 'down' | 'neutral' }) {
  return (
    <Card className="border-none shadow-sm bg-white hover:shadow-lg transition-all rounded-2xl overflow-hidden group">
      <CardContent className="p-6">
        <div className="flex justify-between items-start mb-6">
          <div className="p-3 rounded-xl bg-background group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
            {icon}
          </div>
          <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded-lg ${
            trend === 'up' ? 'bg-green-100 text-green-700' : 
            trend === 'down' ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-700'
          }`}>
            {delta}
          </span>
        </div>
        <h3 className="text-muted-foreground text-xs font-bold uppercase tracking-wider mb-2">{label}</h3>
        <p className="text-2xl font-black text-primary">{value}</p>
      </CardContent>
    </Card>
  );
}

function AlertItem({ type, title, time, description }: { type: 'warning' | 'info' | 'success', title: string, time: string, description: string }) {
  const colors = {
    warning: 'border-l-orange-500',
    info: 'border-l-blue-400',
    success: 'border-l-green-500'
  };

  return (
    <div className={`pl-4 border-l-4 py-2 hover:bg-muted/30 transition-colors rounded-r-lg ${colors[type]}`}>
      <div className="flex justify-between items-center mb-1">
        <h4 className="font-bold text-sm text-primary tracking-tight">{title}</h4>
        <span className="text-[10px] font-bold text-muted-foreground uppercase opacity-50">{time}</span>
      </div>
      <p className="text-xs text-muted-foreground leading-relaxed">{description}</p>
    </div>
  );
}
