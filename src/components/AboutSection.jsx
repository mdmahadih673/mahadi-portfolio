import Image from 'next/image';
import { MapPin, Target, Compass, Mail, ArrowUpRight, Download, BookOpen, Heart } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative w-full bg-[#FFFBD4] text-[#000000] py-24 md:py-36 px-6 md:px-12 selection:bg-[#A90E02] selection:text-[#FFFBD4]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Index Header */}
        <div data-enter="left" className="flex items-center justify-between border-b-2 border-black/15 pb-6 mb-16">
          <div className="flex items-center gap-3">
            <span className="w-8 h-[2px] bg-[#A90E02]" />
            <span className="font-mono-code text-xs font-bold tracking-widest text-[#A90E02] uppercase">
              [ 02 / ABOUT ]
            </span>
          </div>
          <span className="font-mono-code text-xs text-black/60 uppercase tracking-widest">
            ENGINEERING &amp; IDENTITY
          </span>
        </div>

        {/* Large Typographic Editorial Heading */}
        <div data-enter="mask" className="mb-16 md:mb-24">
          <p className="font-mono-code text-xs tracking-widest text-black/50 uppercase mb-4">
            {'// PHILOSOPHY & APPROACH'}
          </p>
          <h2 className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-9xl text-black leading-[0.88] uppercase tracking-tight">
            BUILDING DIGITAL
            <br />
            <span className="text-[#A90E02]">EXPERIENCES THAT</span>
            <br />
            MATTER.
          </h2>
        </div>

        {/* Asymmetric Layout Columns */}
        <div data-stagger="0.16" className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column (5 Cols): Developer Portrait & Status Card */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="about-always-scribble snake-hover-card snake-hover-slow relative border-2 border-black bg-black p-3">
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-black">
                <Image
                  src="/images/about-portrait.jpg"
                  alt="Mahadi Hasan - Editorial Portrait"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-top grayscale hover:grayscale-0 transition-all duration-700"
                />
              </div>

              {/* Card Meta Bar */}
              <div className="mt-3 pt-3 border-t border-white/20 flex items-center justify-between text-[#FFFBD4] font-mono-code text-xs">
                <span>PORTRAIT // 01</span>
                <span className="text-[#A90E02] font-bold">MAHADI HASAN</span>
              </div>
            </div>

            {/* Quick Metadata Pill */}
            <div className="about-always-scribble snake-hover-card snake-hover-slow border border-black/20 p-5 bg-white/40 flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-[#A90E02] shrink-0" />
                <span className="font-mono-code text-xs text-black/80 font-bold uppercase tracking-wider">
                  LOCATION: Bangladesh
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Target className="w-4 h-4 text-[#A90E02] shrink-0" />
                <span className="font-mono-code text-xs text-black/80 font-bold uppercase tracking-wider">
                  ROLE: MERN Stack Developer
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Compass className="w-4 h-4 text-[#A90E02] shrink-0" />
                <span className="font-mono-code text-xs text-black/80 font-bold uppercase tracking-wider">
                  AVAILABILITY: Open for Full-Stack Roles
                </span>
              </div>
            </div>
          </div>

          {/* Right Column (7 Cols): Narrative, Focus & Socials */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            <div className="space-y-6 text-black/85 font-editorial text-lg md:text-xl leading-relaxed">
              <p className="font-bold text-2xl md:text-3xl text-black leading-snug">
                I&apos;m studying for a Diploma in Computer Science and learning web development by building practical projects.
              </p>
              <p>
                I enjoy working across the frontend and backend. My projects give me hands-on practice with React, Next.js,
                Node.js, Express, MongoDB, and TypeScript, while I keep strengthening the fundamentals behind them.
              </p>
              <p>
                I care about clear interfaces and code that is easy to follow. I use AI coding tools as assistants, then review and learn from the code they suggest.
              </p>
            </div>

            {/* Editorial Focus Areas */}
            <div className="pt-8 border-t-2 border-black/15">
              <h3 className="font-mono-code text-xs uppercase tracking-widest text-black/50 mb-6">
                {'// WHAT I’M LEARNING AND BUILDING'}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="border-l-2 border-[#A90E02] pl-4">
                  <h4 className="font-display text-2xl text-black uppercase mb-1">
                    MERN Web Apps
                  </h4>
                  <p className="text-sm text-black/75 leading-normal">
                    Building web apps with React interfaces, Express APIs, and MongoDB data.
                  </p>
                </div>

                <div className="border-l-2 border-[#A90E02] pl-4">
                  <h4 className="font-display text-2xl text-black uppercase mb-1">
                    Next.js Engineering
                  </h4>
                  <p className="text-sm text-black/75 leading-normal">
                    Using the App Router, server and client components, and responsive page layouts.
                  </p>
                </div>

                <div className="border-l-2 border-[#A90E02] pl-4">
                  <h4 className="font-display text-2xl text-black uppercase mb-1">
                    AI-Driven Workflows
                  </h4>
                  <p className="text-sm text-black/75 leading-normal">
                    Using coding assistants in my workflow and checking their suggestions before I keep them.
                  </p>
                </div>

                <div className="border-l-2 border-[#A90E02] pl-4">
                  <h4 className="font-display text-2xl text-black uppercase mb-1">
                    Editorial Aesthetics
                  </h4>
                  <p className="text-sm text-black/75 leading-normal">
                    Exploring typography, spacing, and motion to make interfaces clear and distinctive.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="about-always-scribble snake-hover-card snake-hover-slow border border-black/15 bg-white/40 p-5">
                <div className="mb-4 flex items-center gap-3">
                  <BookOpen className="h-4 w-4 text-[#A90E02]" />
                  <h3 className="font-mono-code text-xs uppercase tracking-widest text-black/60">EDUCATION</h3>
                </div>
                <p className="font-display text-2xl uppercase">Diploma in Computer Science</p>
                <p className="mt-1 font-editorial text-sm text-black/70">Currently studying</p>
                <div className="mt-4 border-t border-black/10 pt-4">
                  <p className="font-display text-xl uppercase">Secondary School Certificate</p>
                  <p className="mt-1 font-editorial text-sm text-black/70">Completed in 2023</p>
                </div>
              </div>
              <div className="about-always-scribble snake-hover-card snake-hover-slow border border-black/15 bg-white/40 p-5">
                <div className="mb-4 flex items-center gap-3">
                  <Heart className="h-4 w-4 text-[#A90E02]" />
                  <h3 className="font-mono-code text-xs uppercase tracking-widest text-black/60">OUTSIDE THE CODE</h3>
                </div>
                <p className="font-editorial text-base leading-relaxed text-black/80">
                  I enjoy playing cricket and programming. Cricket gives me a fun break, while building things with code keeps me curious and learning.
                </p>
              </div>
            </div>

            {/* Social & Direct Contact Links + CV Download */}
            <div className="pt-8 border-t border-black/15 flex flex-wrap items-center gap-4">
              <a
                href="/api/download-cv"
                download="Mahadi_Hasan_MERN_Resume.pdf"
                className="snake-hover snake-hover-fast inline-flex items-center gap-2 px-6 py-3 bg-[#A90E02] text-[#FFFBD4] font-mono-code text-xs uppercase tracking-wider font-bold hover:bg-[#880b02] transition-colors duration-300 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Download CV (PDF)</span>
              </a>

              <a
                href="https://github.com/mdmahadih673"
                target="_blank"
                rel="noopener noreferrer"
                className="snake-hover snake-hover-reverse inline-flex items-center gap-2 px-5 py-3 bg-black text-[#FFFBD4] font-mono-code text-xs uppercase tracking-wider hover:bg-[#A90E02] transition-colors duration-300"
              >
                <GithubIcon className="w-4 h-4" />
                <span>GitHub Profile</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>

              <a
                href="https://www.linkedin.com/in/md-mahadi-hasan-792ba8344/"
                target="_blank"
                rel="noopener noreferrer"
                className="snake-hover snake-hover-fast inline-flex items-center gap-2 px-5 py-3 border-2 border-black text-black font-mono-code text-xs uppercase tracking-wider hover:bg-black hover:text-[#FFFBD4] transition-colors duration-300"
              >
                <LinkedinIcon className="w-4 h-4 text-[#A90E02]" />
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>

              <a
                href="mailto:mdmahadih673@gmail.com"
                className="snake-hover snake-hover-reverse inline-flex items-center gap-2 px-5 py-3 border-2 border-black text-black font-mono-code text-xs uppercase tracking-wider hover:bg-[#A90E02] hover:text-[#FFFBD4] hover:border-[#A90E02] transition-colors duration-300"
              >
                <Mail className="w-4 h-4" />
                <span>Email</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
