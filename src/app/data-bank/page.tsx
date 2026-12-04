
'use client';

import { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, Download, Database, Filter, Calendar, FileJson, Table as TableIcon } from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

const mockDatasets = [
  { id: 'DB-001', name: 'Annual Reservoir Levels 2023', type: 'Hydrology', size: '2.4 MB', format: 'CSV', date: '2023-12-15' },
  { id: 'DB-002', name: 'River Basin Discharge Metrics', type: 'Basin Data', size: '1.8 MB', format: 'Excel', date: '2024-01-10' },
  { id: 'DB-003', name: 'Rainfall Intensity Samples Q4', type: 'Meteorological', size: '850 KB', format: 'JSON', date: '2024-01-05' },
  { id: 'DB-004', name: 'Underground Water Table Map', type: 'Geological', size: '15.2 MB', format: 'GeoJSON', date: '2023-11-20' },
  { id: 'DB-005', name: 'Dam Maintenance Logs Archive', type: 'Administrative', size: '4.1 MB', format: 'PDF', date: '2023-10-30' },
];

export default function DataBankPage() {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Database className="h-6 w-6 text-accent" />
              <h1 className="text-3xl font-headline font-bold text-primary">Data Bank</h1>
            </div>
            <p className="text-muted-foreground">Access and download verified hydrological datasets for professional analysis.</p>
          </div>
          
          <div className="w-full md:w-auto flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1 sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search datasets..." 
                className="pl-10 bg-white"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Button className="bg-primary hover:bg-primary/90">
              <Filter className="mr-2 h-4 w-4" /> Filter
            </Button>
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <aside className="lg:col-span-1 space-y-6">
            <Card className="border-none shadow-sm bg-white">
              <CardHeader>
                <CardTitle className="text-sm uppercase tracking-wider text-muted-foreground">Refine Results</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label>Data Category</Label>
                  <Select defaultValue="all">
                    <SelectTrigger className="bg-background">
                      <SelectValue placeholder="All Categories" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      <SelectItem value="hydrology">Hydrology</SelectItem>
                      <SelectItem value="meteo">Meteorological</SelectItem>
                      <SelectItem value="geo">Geological</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label>Time Period</Label>
                  <Select defaultValue="2024">
                    <SelectTrigger className="bg-background">
                      <SelectValue placeholder="Year" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="2024">2024</SelectItem>
                      <SelectItem value="2023">2023</SelectItem>
                      <SelectItem value="2022">2022</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Format</Label>
                  <div className="grid grid-cols-2 gap-2">
                    <Button variant="outline" size="sm" className="justify-start"><TableIcon className="mr-2 h-3 w-3" /> CSV</Button>
                    <Button variant="outline" size="sm" className="justify-start"><FileJson className="mr-2 h-3 w-3" /> JSON</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </aside>

          {/* Table Area */}
          <div className="lg:col-span-3">
            <Card className="border-none shadow-sm bg-white overflow-hidden">
              <Table>
                <TableHeader className="bg-muted/30">
                  <TableRow>
                    <TableHead className="font-bold">Dataset Name</TableHead>
                    <TableHead className="font-bold">Category</TableHead>
                    <TableHead className="font-bold">Format</TableHead>
                    <TableHead className="font-bold text-right">Size</TableHead>
                    <TableHead className="font-bold text-right">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockDatasets.map((dataset) => (
                    <TableRow key={dataset.id} className="hover:bg-accent/5">
                      <TableCell>
                        <div className="flex flex-col">
                          <span className="font-medium text-primary">{dataset.name}</span>
                          <span className="text-xs text-muted-foreground flex items-center gap-1">
                            <Calendar className="h-3 w-3" /> Updated: {dataset.date}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className="text-sm">{dataset.type}</TableCell>
                      <TableCell>
                        <span className="px-2 py-1 rounded-md bg-secondary text-secondary-foreground text-[10px] font-bold">
                          {dataset.format}
                        </span>
                      </TableCell>
                      <TableCell className="text-right text-sm text-muted-foreground">{dataset.size}</TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm" className="text-primary hover:text-accent hover:bg-transparent">
                          <Download className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
