
'use client';

import { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { BrainCircuit, Loader2, FileText, Copy, Check, Download, Stethoscope } from 'lucide-react';
import { summarizeDocument } from '@/ai/flows/summarize-document-flow';
import { toast } from '@/hooks/use-toast';

export default function SummarizerPage() {
  const [content, setContent] = useState('');
  const [summary, setSummary] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  const handleSummarize = async () => {
    if (!content.trim()) {
      toast({
        title: "Input required",
        description: "Please paste document content to summarize.",
        variant: "destructive"
      });
      return;
    }

    setIsLoading(true);
    try {
      const result = await summarizeDocument({ documentContent: content });
      setSummary(result.summary);
    } catch (error) {
      console.error(error);
      toast({
        title: "Summarization failed",
        description: "An error occurred while processing the document.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(summary);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-5xl mx-auto">
          <header className="text-center mb-12">
            <div className="inline-flex p-3 rounded-full bg-primary/10 mb-4">
              < BrainCircuit className="h-8 w-8 text-primary" />
            </div>
            <h1 className="text-4xl font-headline font-black text-primary mb-3">Health AI Assistant</h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto font-medium">
              Quickly summarize medical reports, research papers, or community health findings using our specialized healthcare-trained AI model.
            </p>
          </header>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Input Side */}
            <Card className="border-none shadow-xl bg-white rounded-[2rem] overflow-hidden">
              <CardHeader className="bg-primary/5">
                <CardTitle className="flex items-center gap-2 text-primary font-bold">
                  <FileText className="h-5 w-5" />
                  Source Text
                </CardTitle>
                <CardDescription className="font-medium text-primary/60">Paste medical or community health content below</CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <Textarea 
                  placeholder="Paste text here (max 10,000 characters)..." 
                  className="min-h-[400px] resize-none focus-visible:ring-primary border-muted rounded-xl"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                />
              </CardContent>
              <CardFooter className="flex justify-between items-center border-t pt-6 bg-muted/20">
                <p className="text-xs text-muted-foreground font-bold">
                  Authorized Personnel Use Only
                </p>
                <Button 
                  onClick={handleSummarize} 
                  disabled={isLoading || !content}
                  className="bg-primary hover:bg-primary/90 rounded-full px-8"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" /> 
                      Summarizing...
                    </>
                  ) : (
                    <>Analyze Content</>
                  )}
                </Button>
              </CardFooter>
            </Card>

            {/* Output Side */}
            <Card className="border-none shadow-xl bg-white rounded-[2rem] relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4">
                <Stethoscope className="h-8 w-8 text-primary opacity-5" />
              </div>
              <CardHeader className="bg-accent/5">
                <CardTitle className="text-primary font-bold">AI Analysis Result</CardTitle>
                <CardDescription className="font-medium text-primary/60">Generated key insights & highlights</CardDescription>
              </CardHeader>
              <CardContent className="min-h-[400px] pt-6">
                {summary ? (
                  <div className="prose prose-sm max-w-none text-primary/80 leading-relaxed font-medium whitespace-pre-wrap">
                    {summary}
                  </div>
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-center opacity-40 py-12">
                    <BrainCircuit className="h-16 w-16 mb-4 text-primary" />
                    <p className="font-bold text-primary">Summarized insights will appear here.</p>
                  </div>
                )}
              </CardContent>
              {summary && (
                <CardFooter className="flex gap-2 border-t pt-6 bg-muted/20">
                  <Button variant="outline" size="sm" onClick={handleCopy} className="flex-1 rounded-full border-primary text-primary">
                    {isCopied ? <Check className="mr-2 h-4 w-4" /> : <Copy className="mr-2 h-4 w-4" />}
                    {isCopied ? 'Copied' : 'Copy Text'}
                  </Button>
                  <Button size="sm" className="flex-1 rounded-full bg-primary">
                    <Download className="mr-2 h-4 w-4" />
                    Export Analysis
                  </Button>
                </CardFooter>
              )}
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
