
'use client';

import { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Search, FileText, Download, Filter, Calendar, ExternalLink, BookOpen } from 'lucide-react';

const mockReports = [
  { id: 'R-01', title: 'Vamanapuram Water Budget 2023-24', category: 'Annual Report', date: 'Feb 2024', status: 'Final' },
  { id: 'R-02', title: 'Monsoon Flood Inundation Mapping', category: 'Technical Study', date: 'Jan 2024', status: 'Restricted' },
  { id: 'R-03', title: 'Hydromet Station Calibration Log Q4', category: 'Operational', date: 'Dec 2023', status: 'Archived' },
  { id: 'R-04', title: 'Groundwater Table Depletion Analysis', category: 'Research', date: 'Nov 2023', status: 'Final' },
  { id: 'R-05', title: 'Revised Spillway Safety Protocol', category: 'Manual', date: 'Oct 2023', status: 'Mandatory' },
];

export default function RepositoryPage() {
  const [search, setSearch] = useState('');

  const filteredReports = mockReports.filter(report => 
    report.title.toLowerCase().includes(search.toLowerCase()) || 
    report.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <BookOpen className="h-6 w-6 text-primary" />
                </div>
                <h1 className="text-3xl font-headline font-black text-primary tracking-tight">Digital Repository</h1>
              </div>
              <p className="text-muted-foreground text-sm font-medium uppercase tracking-widest">Official VHO Document Archive</p>
            </div>
            
            <div className="flex w-full md:w-auto gap-2">
              <div className="relative flex-1 md:w-80">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="Search reports or circulars..." 
                  className="pl-10 bg-white rounded-xl border-accent/20 h-11"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <Button variant="outline" size="icon" className="h-11 w-11 rounded-xl">
                <Filter className="h-4 w-4" />
              </Button>
            </div>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredReports.map((report) => (
              <Card key={report.id} className="group border-none shadow-sm hover:shadow-lg transition-all duration-300 rounded-2xl bg-white overflow-hidden border-t-2 border-transparent hover:border-accent">
                <CardHeader className="pb-4">
                  <div className="flex justify-between items-start mb-4">
                    <Badge variant="secondary" className="bg-primary/5 text-primary text-[10px] font-bold tracking-widest uppercase py-1">{report.category}</Badge>
                    <span className="text-[10px] font-bold text-muted-foreground flex items-center gap-1">
                      <Calendar className="h-3 w-3" /> {report.date}
                    </span>
                  </div>
                  <CardTitle className="text-lg font-bold text-primary group-hover:text-accent transition-colors leading-snug">
                    {report.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center gap-2">
                       <div className="p-2 rounded-lg bg-accent/10 text-accent">
                          <FileText className="h-4 w-4" />
                       </div>
                       <span className="text-xs font-bold text-primary/60">PDF Document</span>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg hover:bg-accent hover:text-white">
                        <Download className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg hover:bg-accent hover:text-white">
                        <ExternalLink className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
            
            <Card className="border-2 border-dashed border-muted bg-transparent flex flex-col items-center justify-center p-12 text-center rounded-2xl hover:border-accent transition-colors cursor-pointer group">
              <div className="p-4 rounded-full bg-muted group-hover:bg-accent/10 transition-colors mb-4">
                 <FileText className="h-8 w-8 text-muted-foreground group-hover:text-accent" />
              </div>
              <p className="text-sm font-bold text-muted-foreground group-hover:text-primary">Upload New Report</p>
              <p className="text-xs text-muted-foreground mt-1">Authorized personnel only</p>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
