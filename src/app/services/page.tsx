'use client';

import { Navbar } from '@/components/layout/Navbar';
import { 
  Heart, 
  Brain, 
  Sparkles, 
  Activity, 
  TrendingUp,
  MessageSquare,
  ShieldPlus,
  Leaf,
  Baby,
  MapPin,
  Phone,
  CheckCircle2,
  ChevronRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function ServicesPage() {
  const router = useRouter();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleInquiry = (serviceName: string) => {
    router.push(`/contact?service=${encodeURIComponent(serviceName)}`);
  };

  const services = [
    { 
      name: "Yoga Therapy", 
      icon: <Activity className="h-5 w-5" />, 
      description: "Tailored wellness focusing on physical and mental resilience.",
      usefulness: "Highly effective for chronic pain management and strength.",
      tags: ["Flexibility", "Pain Relief", "Vitality"]
    },
    { 
      name: "Reiki Healing", 
      icon: <Sparkles className="h-5 w-5" />, 
      description: "Japanese technique for stress reduction and natural healing.",
      usefulness: "Accelerates recovery and dissolves emotional blockages.",
      tags: ["Recovery", "Relaxation", "Stress"]
    },
    { 
      name: "Prosperity Reiki", 
      icon: <TrendingUp className="h-5 w-5" />, 
      description: "Energy healing focused on removing barriers to success.",
      usefulness: "Empowers professional goals and fosters abundance.",
      tags: ["Goals", "Manifestation", "Abundance"]
    },
    { 
      name: "Gratitude Therapy", 
      icon: <Heart className="h-5 w-5" />, 
      description: "Brain-rewiring technique for positive life outlooks.",
      usefulness: "Proven to reduce stress hormones and improve sleep.",
      tags: ["Anxiety", "Sleep", "Happiness"]
    },
    { 
      name: "NLP Training", 
      icon: <Brain className="h-5 w-5" />, 
      description: "Science of re-programming mental and behavioral habits.",
      usefulness: "Excellent for overcoming phobias and enhancing leadership.",
      tags: ["Leadership", "Growth", "Communication"]
    },
    { 
      name: "Psychological Counseling", 
      icon: <MessageSquare className="h-5 w-5" />, 
      description: "Professional talk therapy in a safe environment.",
      usefulness: "Vital for managing depression and life transitions.",
      tags: ["Depression", "Stress", "Transitions"]
    },
    { 
      name: "Bach Flower Therapy", 
      icon: <Leaf className="h-5 w-5" />, 
      description: "Energy medicine for emotional balance and inner peace.",
      usefulness: "Gentle balancing for fears and restored stability.",
      tags: ["Fear Management", "Mood", "Stability"]
    },
    { 
      name: "Geriatric Care", 
      icon: <ShieldPlus className="h-5 w-5" />, 
      description: "Dignified home medical support for the elderly.",
      usefulness: "Ensures senior dignity and reduces caregiver burnout.",
      tags: ["Elderly Care", "Nursing", "Dignity"]
    },
    { 
      name: "Womb School", 
      icon: <Baby className="h-5 w-5" />, 
      description: "Prenatal program for early child development.",
      usefulness: "Reduces pregnancy stress and promotes fetal bonding.",
      tags: ["Prenatal", "Bonding", "Pregnancy"]
    }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-background text-center flex-1">
      <Navbar />
      
      <main className="container mx-auto px-4 py-12 md:py-16 text-center flex-1">
        <header className="mb-12 text-center max-w-4xl mx-auto">
          <span className="text-[10px] font-black text-accent uppercase tracking-[0.4em] mb-2 block">Our Spectrum</span>
          <h1 className="mb-4 text-primary font-black uppercase tracking-tighter text-3xl md:text-4xl leading-tight">Specialized Healthcare & Healing</h1>
          <p className="text-muted-foreground text-[16px] md:text-[18px] font-medium opacity-85 leading-relaxed">
            Integrating modern medical excellence with ancient holistic traditions in Kakinada.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20 max-w-6xl mx-auto text-left">
          {services.map((service, i) => (
            <Card 
              key={i} 
              className="bg-white rounded-[1.5rem] border border-muted/20 shadow-lg overflow-hidden group hover:shadow-xl transition-all flex flex-col h-full"
            >
              <CardContent className="p-6 flex flex-col flex-1">
                <div className="mb-4 p-2.5 rounded-xl bg-primary/5 group-hover:bg-primary/10 transition-all inline-flex self-start">
                  <div className="text-primary group-hover:scale-110 transition-transform">
                    {service.icon}
                  </div>
                </div>

                <h3 className="text-[16px] md:text-[18px] font-black text-primary mb-3 uppercase tracking-tighter group-hover:text-accent transition-colors">
                  {service.name}
                </h3>

                <div className="space-y-3 flex-1">
                  <div>
                    <h4 className="text-[8px] font-black uppercase tracking-widest text-muted-foreground/60 mb-1">Description</h4>
                    <p className="text-muted-foreground font-medium text-[13px] leading-relaxed">{service.description}</p>
                  </div>

                  <div>
                    <h4 className="text-[8px] font-black uppercase tracking-widest text-muted-foreground/60 mb-1">Usefulness</h4>
                    <div className="flex gap-2 items-start">
                       <CheckCircle2 className="h-3 w-3 text-accent shrink-0 mt-0.5" />
                       <p className="text-muted-foreground font-medium text-[12px] leading-snug italic">{service.usefulness}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t flex flex-wrap gap-1 mb-4">
                  {service.tags.map((tag, idx) => (
                    <span key={idx} className="text-[7px] font-black text-primary/70 uppercase tracking-widest bg-primary/5 px-2 py-0.5 rounded-full border border-primary/10">
                      {tag}
                    </span>
                  ))}
                </div>

                <Button 
                  onClick={() => handleInquiry(service.name)}
                  className="w-full bg-primary hover:bg-primary/90 py-4 h-10 text-[10px] font-black rounded-full uppercase tracking-widest shadow-md transition-all active:scale-95"
                >
                  Inquire Now <ChevronRight className="ml-1 h-3 w-3" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <section className="bg-primary text-primary-foreground p-8 rounded-[2.5rem] mb-20 max-w-4xl mx-auto shadow-2xl relative overflow-hidden flex flex-col items-center">
          <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
             <ShieldPlus className="h-48 w-48 rotate-12" />
          </div>
          
          <div className="relative z-10 space-y-10 w-full text-center">
            <h2 className="text-white uppercase tracking-tighter text-2xl font-black">Professional Consultation</h2>
            
            <div className="grid sm:grid-cols-2 gap-8 items-center text-center">
              <div className="flex flex-col items-center gap-3">
                <div className="p-3 rounded-full bg-white/10">
                  <MapPin className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <p className="font-black text-lg uppercase tracking-tighter mb-1 text-white">Headquarters</p>
                  <p className="text-[13px] opacity-80 font-medium">Adarsha Nagar, Cheediga Road<br/>Kakinada, Andhra Pradesh - 533006</p>
                </div>
              </div>
              <div className="flex flex-col items-center gap-3">
                <div className="p-3 rounded-full bg-white/10">
                  <Phone className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <p className="font-black text-lg uppercase tracking-tighter mb-1 text-white">Direct Inquiry</p>
                  <div className="flex flex-col gap-1">
                    <a href="tel:9030111973" className="text-xl font-black text-accent hover:underline">9030111973</a>
                    <a href="tel:9494787678" className="text-xl font-black text-accent hover:underline">9494787678</a>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-[2rem] p-8 text-primary shadow-xl max-w-xl mx-auto text-center border-t-4 border-accent">
              <h3 className="mb-3 uppercase tracking-tighter text-xl font-black">Start Your Healing Journey</h3>
              <p className="text-muted-foreground mb-8 font-medium text-[14px] leading-relaxed">
                Connect directly with Dr. Mahalakshmi Kumar and our expert team via WhatsApp for a personalized assessment.
              </p>
              <Button 
                onClick={() => handleInquiry("General Consultation")}
                className="bg-primary text-primary-foreground hover:bg-primary/90 w-full h-14 rounded-full font-black text-[16px] uppercase tracking-widest shadow-lg transform active:scale-95 transition-all"
              >
                Inquire Now
              </Button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
