'use client';

import * as React from 'react';
import { useState, useEffect, Suspense, use } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue,
  SelectGroup,
  SelectLabel,
  SelectSeparator
} from '@/components/ui/select';
import { PhoneCall, Mail, MapPin, Clock, Send, Heart, Award } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { useSearchParams } from 'next/navigation';

const VHO_SERVICES = [
  "Yoga Therapy",
  "Reiki Healing",
  "Prosperity Reiki",
  "Gratitude Therapy",
  "NLP Training",
  "Psychological Counseling",
  "Bach Flower Therapy",
  "Geriatric Care",
  "Womb School",
  "Crystal Healing",
  "Psychotherapy",
  "Advanced Psychotherapy",
  "Premarital Counselling",
  "Postmarital Counselling",
  "Teenager Troubleshooting",
  "Happy Parenting",
  "Colours of Life",
  "School Counselling",
  "Home & Old Age Care",
  "Community Awareness",
  "General Consultation",
  "Join Our Team"
];

function ContactContent() {
  const searchParams = useSearchParams();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    subject: '',
    message: '',
    typeInquiry: true,
    typeBooking: false
  });

  useEffect(() => {
    const serviceParam = searchParams.get('service');
    if (serviceParam && VHO_SERVICES.includes(serviceParam)) {
      const customMessage = serviceParam === "Join Our Team" 
        ? "I am interested in joining your team. I would like to learn more about volunteering or professional opportunities."
        : `I am interested in the ${serviceParam} service. Could you please provide more details?`;

      setFormData(prev => ({
        ...prev,
        subject: serviceParam,
        message: customMessage
      }));
    }
  }, [searchParams]);

  const OWNER_NUMBER = '919030111973';

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleServiceChange = (value: string) => {
    const customMessage = value === "Join Our Team" 
      ? "I am interested in joining your team. I would like to learn more about volunteering or professional opportunities."
      : `I am interested in the ${value} service. Could you please provide more details?`;

    setFormData(prev => ({ 
      ...prev, 
      subject: value,
      message: customMessage
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.phone || !formData.message) {
      toast({
        title: "Missing Information",
        description: "Please fill in your name, phone number, and message.",
        variant: "destructive"
      });
      return;
    }

    fetch('/api/inquiries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: formData.name,
        phone: formData.phone,
        email: formData.email,
        service: formData.subject || 'General Consultation',
        message: formData.message,
      }),
    }).catch(() => {});

    const requestTypes = [];
    if (formData.subject !== "Join Our Team") {
      if (formData.typeInquiry) requestTypes.push("General Inquiry");
      if (formData.typeBooking) requestTypes.push("Session Booking");
    }

    const requestTypeLine = requestTypes.length > 0 
      ? `\n- *Request Type:* ${requestTypes.join(' & ')}` 
      : (formData.subject === "Join Our Team" ? "" : "\n- *Request Type:* General");

    const messageText = `*Inquiry Details:*${requestTypeLine}\n- *Name:* ${formData.name}\n- *Phone:* ${formData.phone}${formData.email ? `\n- *Email:* ${formData.email}` : ''}\n- *Subject:* ${formData.subject}\n- *Message:* ${formData.message}`;
    
    const url = `https://wa.me/${OWNER_NUMBER}?text=${encodeURIComponent(messageText)}`;
    
    window.open(url, '_blank');
    
    toast({
      title: "Redirecting...",
      description: "Opening WhatsApp to send your inquiry directly to Dr. Mahalakshmi.",
    });
  };

  return (
    <main className="container max-w-6xl py-8 sm:py-16">
      <div className="grid lg:grid-cols-5 gap-6 sm:gap-10 lg:gap-12">
        <div className="lg:col-span-2 space-y-6 sm:space-y-8">
          <div className="text-center lg:text-left">
            <h1 className="mb-3 sm:mb-4">Reach Out to VHO</h1>
            <p className="text-muted-foreground font-medium text-[15px] sm:text-[16px]">
              Whether you seek geriatric care, holistic therapy, or wish to join our mission, we are here to guide you.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 sm:gap-6 lg:gap-5">
            <ContactInfoCard 
              icon={<PhoneCall className="h-4 sm:h-5 w-4 sm:w-5 text-accent" />} 
              label="Phone" 
              value={
                <div className="flex flex-wrap gap-x-2">
                  <a href="tel:9030111973" className="hover:text-accent transition-colors underline decoration-accent/30 underline-offset-4">9030111973</a>
                  <span className="opacity-30">/</span>
                  <a href="tel:9494787678" className="hover:text-accent transition-colors underline decoration-accent/30 underline-offset-4">9494787678</a>
                </div>
              } 
            />
            <ContactInfoCard 
              icon={<Mail className="h-4 sm:h-5 w-4 sm:w-5 text-accent" />} 
              label="Email" 
              value={
                <a href="mailto:vhomindlinekkd@gmail.com" className="hover:text-accent transition-colors underline decoration-accent/30 underline-offset-4">vhomindlinekkd@gmail.com</a>
              } 
            />
            <ContactInfoCard 
              icon={<MapPin className="h-4 sm:h-5 w-4 sm:w-5 text-accent" />} 
              label="Address" 
              value={
                <a 
                  href="https://maps.app.goo.gl/9yG5L6j5Wv6u5GvG9" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:text-accent transition-colors"
                >
                  Adarsha Nagar, Cheediga, Kakinada - 533006
                </a>
              } 
            />
            <ContactInfoCard icon={<Clock className="h-4 sm:h-5 w-4 sm:w-5 text-accent" />} label="Open Daily" value="09:30 AM – 06:30 PM" />
          </div>

          <Card className="bg-primary text-primary-foreground border-none rounded-[1.5rem] sm:rounded-[2rem] shadow-xl overflow-hidden relative">
            <Award className="absolute -right-4 -bottom-4 h-20 sm:h-24 w-20 sm:w-24 text-accent/10 rotate-12" />
            <CardContent className="p-5 sm:p-8 flex items-center gap-4 relative z-10">
              <div className="p-3 rounded-full bg-white/10 shrink-0">
                <Heart className="h-5 sm:h-6 w-5 sm:w-6 text-accent" />
              </div>
              <div>
                <h4 className="font-bold text-[16px] sm:text-[18px]">Compassionate Care</h4>
                <p className="text-[12px] opacity-80 mb-0">Treating root causes of systemic illness.</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-3">
          <Card className="border-none shadow-2xl bg-white p-4 sm:p-6 lg:p-8 rounded-[1.5rem] sm:rounded-[2rem]">
            <CardHeader className="px-0 sm:px-2 pt-0 sm:pt-2">
              <CardTitle className="text-[20px] sm:text-[24px] text-primary font-bold uppercase tracking-tighter">Inquiry & Session Booking</CardTitle>
              <CardDescription className="font-medium text-muted-foreground text-[14px] sm:text-[15px]">Please provide details and we will connect via WhatsApp.</CardDescription>
            </CardHeader>
            <CardContent className="px-0 sm:px-2">
              <form onSubmit={handleSubmit} className="space-y-6">
                {formData.subject !== "Join Our Team" && (
                  <div className="space-y-3">
                    <Label className="font-bold text-[12px] sm:text-[14px] uppercase tracking-wider">Type of Request</Label>
                    <div className="flex flex-wrap gap-6">
                      <div className="flex items-center space-x-2">
                        <Checkbox 
                          id="typeInquiry" 
                          checked={formData.typeInquiry}
                          onCheckedChange={(checked) => setFormData(prev => ({ ...prev, typeInquiry: checked === true }))}
                        />
                        <Label htmlFor="typeInquiry" className="text-[15px] font-medium cursor-pointer">General Inquiry</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox 
                          id="typeBooking" 
                          checked={formData.typeBooking}
                          onCheckedChange={(checked) => setFormData(prev => ({ ...prev, typeBooking: checked === true }))}
                        />
                        <Label htmlFor="typeBooking" className="text-[15px] font-medium cursor-pointer">Session Booking</Label>
                      </div>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="font-bold text-[12px] sm:text-[14px] uppercase tracking-wider">Full Name</Label>
                    <Input 
                      id="name" 
                      placeholder="Your Name" 
                      className="h-11 sm:h-12 rounded-xl text-[16px]" 
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="font-bold text-[12px] sm:text-[14px] uppercase tracking-wider">Contact Number</Label>
                    <Input 
                      id="phone" 
                      placeholder="+91" 
                      className="h-11 sm:h-12 rounded-xl text-[16px]" 
                      value={formData.phone}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="email" className="font-bold text-[12px] sm:text-[14px] uppercase tracking-wider">Email Address (Optional)</Label>
                  <Input 
                    id="email" 
                    type="email" 
                    placeholder="email@example.com" 
                    className="h-11 sm:h-12 rounded-xl text-[16px]" 
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="subject" className="font-bold text-[12px] sm:text-[14px] uppercase tracking-wider">Nature of Interest</Label>
                  <Select value={formData.subject} onValueChange={handleServiceChange}>
                    <SelectTrigger className="h-11 sm:h-12 rounded-xl text-[16px]">
                      <SelectValue placeholder="What are you interested in?" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectLabel className="text-[12px] font-black uppercase tracking-widest text-muted-foreground/50 px-2 py-2">Healing Services</SelectLabel>
                        {VHO_SERVICES.filter(s => s !== "Join Our Team").map((service) => (
                          <SelectItem key={service} value={service}>
                            {service}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                      <SelectSeparator className="my-2" />
                      <SelectGroup>
                        <SelectLabel className="text-[12px] font-black uppercase tracking-widest text-muted-foreground/50 px-2 py-2">Opportunities</SelectLabel>
                        <SelectItem value="Join Our Team" className="font-bold text-primary">
                          Join Our Team / Volunteering
                        </SelectItem>
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="font-bold text-[12px] sm:text-[14px] uppercase tracking-wider">Message</Label>
                  <Textarea 
                    id="message" 
                    placeholder="How can we assist you today?" 
                    className="min-h-[100px] sm:min-h-[150px] resize-none rounded-xl text-[16px]" 
                    value={formData.message}
                    onChange={handleChange}
                    required
                  />
                </div>

                <Button type="submit" className="w-full bg-primary hover:bg-primary/90 py-6 sm:py-7 text-[16px] sm:text-[18px] font-bold rounded-full shadow-lg shadow-primary/20 transition-transform active:scale-95 uppercase tracking-tighter">
                  <Send className="mr-2 h-4 sm:h-5 w-4 sm:w-5" /> Submit & Chat on WhatsApp
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}

export default function ContactPage(props: {
  params: Promise<any>;
  searchParams: Promise<any>;
}) {
  use(props.params);
  use(props.searchParams);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Suspense fallback={<div className="container py-20 text-center font-bold">Loading...</div>}>
        <ContactContent />
      </Suspense>
    </div>
  );
}

function ContactInfoCard({ icon, label, value }: { icon: React.ReactNode, label: string, value: React.ReactNode }) {
  return (
    <div className="flex items-start gap-3 sm:gap-4 group">
      <div className="p-2 sm:p-3 rounded-[1rem] sm:rounded-[1.2rem] bg-white shadow-sm border border-transparent group-hover:border-accent group-hover:bg-accent/5 transition-all shrink-0">
        {icon}
      </div>
      <div>
        <h4 className="text-[12px] font-black text-muted-foreground uppercase tracking-[0.2em]">{label}</h4>
        <div className="text-primary font-bold text-[14px] sm:text-[16px] break-words leading-snug">{value}</div>
      </div>
    </div>
  );
}
