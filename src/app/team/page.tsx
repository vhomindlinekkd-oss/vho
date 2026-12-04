'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Award, Heart, ExternalLink } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';
import { useEffect } from 'react';

export default function TeamPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const leadershipTeam = [
    { name: "N B MAANASA", role: "President", gender: "female" },
    { name: "Sandhya Raju", role: "Vice President", gender: "female" },
    { name: "Raju PSSN", role: "Treasurer", gender: "male" },
    { name: "Nandika Jyothi Anand", role: "Executive Member", gender: "male" }
  ];

  const advisorTeam = [
    { name: "Dr.NBR Sharma M.D", role: "Kakinada", gender: "male" },
    { name: "Dr.Venakat Rao M.D", role: "Kakinada", gender: "male" },
    { name: "Jawaharlal Nehru", role: "Deputy collector", gender: "male" },
    { name: "N.Vijay Krishna Rao DSP", role: "Hyderabad", gender: "male" },
    { name: "Dr. M Srinivas Rao", role: "Cardiologist", gender: "male" },
    { name: "Prof. Jayanthu", role: "HoD IIT", gender: "male" },
    { name: "Samatha IRS", role: "Chennai", gender: "female" },
    { name: "Srividya", role: "Mumbai", gender: "female" },
    { name: "Srivinal malik", role: "Gujarat", gender: "male" },
    { name: "Dr. Visalakshmi MBBS", role: "Orissa", gender: "female" },
    { name: "Dr. Aneela Priya", role: "DM(Gastro)", gender: "female" },
    { name: "Dr. Sahit", role: "Oncologist", gender: "male" },
    { name: "Dr. Jahnavi", role: "USA", gender: "female" },
    { name: "Dr Vishanvi", role: "UK", gender: "female" },
    { name: "Rayudubabu K", role: "Riyadh", gender: "male" },
  ];

  const medicalTeam = [
    { name: "Dr. Nandika Mahalakshmi Kumar", role: "Psychologist & Counselor", gender: "male", isFounder: true },
    { name: "Dr. Hyma Prasad", role: "Dietitian & Yoga Trainer", gender: "female", website: "https://hymavathi.com/" },
    { name: "Dr. Jahnavi", role: "Physiotherapist", gender: "female" },
    { name: "Dr. Seshu Kumari", role: "Medical Consultant", gender: "female" },
    { name: "Dr. Vinjarupu Janardhan", role: "Psychologist", gender: "male" }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-background flex-1">
      <Navbar />
      
      <main className="container mx-auto px-4 py-12 md:py-20 text-center flex-1">
        <div className="max-w-6xl mx-auto text-center">
          {/* Header */}
          <header className="mb-16 md:mb-24 text-center">
             <h1 className="text-[32px] md:text-[48px] font-black uppercase text-primary mb-4 text-center">Meet Our Experts</h1>
             <p className="text-[16px] md:text-[18px] text-muted-foreground max-w-2xl mx-auto font-medium leading-relaxed opacity-85 text-center">
               A dedicated team of professionals working towards a healthier, more balanced community.
             </p>
          </header>

          {/* Leadership Section */}
          <section className="mb-20 scroll-mt-24 text-center">
            <div className="mb-12 text-center">
               <span className="text-[14px] font-black text-accent uppercase tracking-[0.4em] mb-3 block">Executive Board</span>
               <h2 className="text-[28px] md:text-[36px] font-black uppercase text-primary mb-4 text-center">Leadership Team</h2>
               <div className="h-1 w-16 bg-primary/20 mx-auto rounded-full" />
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto justify-center">
              {leadershipTeam.map((member, i) => (
                <TeamMemberCard key={i} member={member} isLeadership />
              ))}
            </div>
          </section>

          {/* Medical Team Section */}
          <section className="mb-20 text-center">
            <div className="mb-12 text-center">
               <span className="text-[14px] font-black text-muted-foreground uppercase tracking-[0.4em] mb-3 block">Medical Excellence</span>
               <h2 className="text-[28px] md:text-[36px] font-black uppercase text-primary mb-4 text-center">Medical Team</h2>
               <div className="h-1 w-12 bg-muted mx-auto rounded-full" />
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 justify-center">
              {medicalTeam.map((member, i) => (
                <TeamMemberCard key={i} member={member} />
              ))}
            </div>
          </section>

          {/* Advisor Team Section */}
          <section className="mb-20 text-center">
            <div className="mb-12 text-center">
               <span className="text-[14px] font-black text-muted-foreground uppercase tracking-[0.4em] mb-3 block">Strategic Guidance</span>
               <h2 className="text-[28px] md:text-[36px] font-black uppercase text-primary mb-4 text-center">Board of Advisors</h2>
               <div className="h-1 w-12 bg-muted mx-auto rounded-full" />
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 justify-center">
              {advisorTeam.map((member, i) => (
                <TeamMemberCard key={i} member={member} />
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

function TeamMemberCard({ member, isLeadership = false }: { member: any, isLeadership?: boolean }) {
  const femalePlaceholder = PlaceHolderImages.find(img => img.id === 'female-placeholder')?.imageUrl;
  const malePlaceholder = PlaceHolderImages.find(img => img.id === 'male-placeholder')?.imageUrl;
  const founderImage = PlaceHolderImages.find(img => img.id === 'founder-image')?.imageUrl;
  
  // Logic to determine the correct profile image
  let profileImage = member.gender === 'female' ? femalePlaceholder : malePlaceholder;
  if (member.isFounder && founderImage) {
    profileImage = founderImage;
  }

  const CardBody = (
    <div className="flex flex-col group h-full items-center text-center">
      <div className={cn(
        "relative overflow-hidden transition-all duration-500 bg-[#F1F5F9] border-4 border-white shadow-lg group-hover:shadow-2xl group-hover:-translate-y-2 mb-6 w-full", 
        isLeadership ? "aspect-[4/5] rounded-[2rem]" : "aspect-[4/5] rounded-[1.5rem]"
      )}>
        {profileImage && (
          <Image 
            src={profileImage} 
            alt={member.name} 
            fill 
            className="object-fill transition-transform duration-700 group-hover:scale-110"
            sizes="(max-width: 768px) 50vw, 20vw"
            unoptimized
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        {(isLeadership || member.isFounder) && (
          <div className="absolute bottom-6 right-6 p-3 rounded-full bg-white/90 backdrop-blur-md text-primary opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0 shadow-lg">
             <Award className="h-5 w-5" />
          </div>
        )}
      </div>
      <div className="space-y-2 text-center flex-1">
        <h3 className={cn(
          "font-black text-primary leading-tight uppercase transition-colors group-hover:text-accent text-center",
          isLeadership ? "text-[20px] md:text-[22px]" : "text-[18px] md:text-[20px]"
        )}>
          {member.name}
        </h3>
        <p className="text-[14px] text-muted-foreground font-black uppercase tracking-widest text-center">
          {member.role}
        </p>
      </div>
    </div>
  );

  if (member.website) {
    return (
      <Link href={member.website} target="_blank" rel="noopener noreferrer" className="block h-full w-full">
        {CardBody}
      </Link>
    );
  }

  return <div className="w-full">{CardBody}</div>;
}