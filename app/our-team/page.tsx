import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import TopBanner from '@/components/TopBanner';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingIcons from '@/components/FloatingIcons';
import { Users, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Our Team | Stylish Fox',
  description: 'Four Friends. One Vision. Meet the founders behind Stylish Fox.',
};

interface TeamMember {
  initials: string;
  name: string;
  role: string;
  headline: string;
  description: string;
}

const teamMembers: TeamMember[] = [
  {
    initials: 'JJ',
    name: 'Josey joseph',
    role: 'CO-FOUNDER',
    headline: 'Fabric Selection, Marketing & Customer Experience',
    description: 'Bringing a passion for fashion into fabric selection, brand marketing and building meaningful customer relationships.',
  },
  {
    initials: 'SS',
    name: 'SACHIN SAJI',
    role: 'CO-FOUNDER',
    headline: 'Accounts, Vendor Coordination & Operations',
    description: 'Managing financial coordination, vendor relationships and day-to-day operations.',
  },
  {
    initials: 'AV',
    name: 'AMAL VIJAY',
    role: 'CO-FOUNDER',
    headline: 'Procurement, Technology & Operations',
    description: 'Bringing a technology background together with procurement and operational coordination.',
  },
  {
    initials: 'FA',
    name: 'FEBIN ANTONY',
    role: 'CO-FOUNDER',
    headline: 'Procurement, Shipping & Logistics',
    description: 'Bringing trading and shipping experience to product sourcing and delivery coordination.',
  },
];

export default function OurTeamPage() {
  return (
    <div className="min-h-screen flex flex-col bg-black text-white selection:bg-[#fef08a] selection:text-black">
      <TopBanner />
      <Header />

      <main className="flex-1">
        {/* Main Team Hero & Cards Section */}
        <section className="relative py-16 sm:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
          {/* Subtle radial glow background consistent with about-us */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-zinc-850/20 via-black to-black -z-10 pointer-events-none" />

          <div className="max-w-7xl mx-auto space-y-12">
            {/* Header Titles */}
            <div className="text-center space-y-4">
              <div className="inline-flex items-center justify-center gap-2.5">
                <span className="text-xs sm:text-sm font-bold tracking-[0.25em] text-zinc-300 uppercase">
                  MEET OUR TEAM
                </span>
                <span className="w-8 h-[2px] bg-[#fef08a] inline-block" />
              </div>

              <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-white uppercase leading-tight">
                FOUR FRIENDS. <span className="text-[#fef08a]">ONE VISION.</span>
              </h1>

              <p className="text-xs sm:text-sm md:text-base text-zinc-400 max-w-2xl mx-auto leading-relaxed">
                Different backgrounds, a shared passion for fashion and entrepreneurship brought us together to build Stylish Fox.
              </p>
            </div>

            {/* Team Cards Grid (4 columns on desktop matching reference and app UI) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-2">
              {teamMembers.map((member) => (
                <div
                  key={member.name}
                  className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-6 sm:p-7 flex flex-col justify-between hover:border-[#fef08a]/60 hover:shadow-lg hover:shadow-[#fef08a]/5 transition-all duration-300 group"
                >
                  <div className="space-y-5">
                    {/* Initials Badge with brand theme accent border */}
                    <div className="w-14 h-14 rounded-xl bg-black border-2 border-[#fef08a] flex items-center justify-center text-lg font-black text-[#fef08a] group-hover:scale-105 transition-transform duration-200">
                      {member.initials}
                    </div>

                    {/* Member Details */}
                    <div className="space-y-1">
                      <h3 className="text-lg font-black text-white uppercase tracking-wider">
                        {member.name}
                      </h3>
                      <p className="text-xs font-bold text-[#fef08a] tracking-widest uppercase">
                        {member.role}
                      </p>
                    </div>

                    {/* Headline / Focus Areas */}
                    <h4 className="text-sm font-semibold text-zinc-200 leading-snug">
                      {member.headline}
                    </h4>

                    {/* Description */}
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      {member.description}
                    </p>
                  </div>

                  {/* Card Footer: Icon + STYLISH FOX TEAM */}
                  <div className="pt-6 border-t border-zinc-800/80 mt-6 flex items-center gap-2.5 text-[11px] font-semibold text-zinc-400 uppercase tracking-widest">
                    <Users className="w-4 h-4 text-[#fef08a]" />
                    <span>STYLISH FOX TEAM</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom Tagline matching reference and website accents */}
            <div className="pt-8 text-center">
              <p className="text-base sm:text-xl font-black text-[#fef08a] uppercase tracking-wider">
                ONE FRIENDSHIP. ONE VISION. ONE JOURNEY.
              </p>
            </div>
          </div>
        </section>

        {/* Link / Story Section */}
        <section className="bg-zinc-950 border-t border-zinc-800 py-10 px-4 text-center">
          <Link
            href="/about-us"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-black text-[#fef08a] hover:text-white transition-colors group"
          >
            <span>Discover the Stylish Fox story</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </section>
      </main>

      <Footer />
      <FloatingIcons />
    </div>
  );
}
