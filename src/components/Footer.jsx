import { ArrowUpRight, ArrowUp } from 'lucide-react';
import Link from 'next/link';

const footerLinks = [
  { label: 'About', href: '/#about' },
  { label: 'Skills', href: '/#skills' },
  { label: 'Projects', href: '/#works' },
  { label: 'Contact', href: '/#contact' },
];

export default function Footer() {
  return (
    <footer className="w-full border-t border-[#262626] bg-black px-5 py-10 text-[#FFFBD4] sm:px-6 md:px-12 md:py-12">
      <div className="mx-auto grid max-w-7xl gap-9 sm:grid-cols-2 lg:grid-cols-12 lg:items-start">
        <div className="flex items-center gap-4 sm:col-span-2 lg:col-span-5">
          <div className="relative flex h-11 w-11 shrink-0 items-center justify-center border border-[#FFFBD4]/40 bg-[#080808]">
            <span className="font-display pt-0.5 text-2xl leading-none tracking-widest">MH</span>
            <span aria-hidden="true" className="absolute -right-1 -top-1 h-2 w-2 bg-[#A90E02]" />
          </div>
          <div>
            <p className="font-editorial text-sm font-bold uppercase tracking-wider">Mahadi Hasan</p>
            <p className="mt-1 font-mono-code text-[11px] text-[#A8A8A8]">MERN Stack Developer · Bangladesh</p>
          </div>
        </div>

        <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-x-6 gap-y-3 font-mono-code text-xs uppercase tracking-wider sm:col-span-1 lg:col-span-3">
          {footerLinks.map((link) => (
            <Link key={link.href} href={link.href} className="w-fit text-[#A8A8A8] transition-colors hover:text-[#FFFBD4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A90E02]">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex flex-col items-start gap-3 sm:col-span-1 lg:col-span-4 lg:items-end">
          <p className="font-editorial text-sm text-[#A8A8A8]">Open to learning, collaboration, and junior opportunities.</p>
          <a href="mailto:mdmahadih673@gmail.com" className="inline-flex items-center gap-2 font-mono-code text-xs uppercase tracking-wider text-[#FFFBD4] transition-colors hover:text-[#A90E02] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A90E02]">
            Say hello <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 text-[#A90E02]" />
          </a>
        </div>
      </div>

      <div className="mx-auto mt-9 flex max-w-7xl flex-col gap-3 border-t border-[#1F1F1F] pt-5 font-mono-code text-[10px] uppercase tracking-wider text-[#777] sm:flex-row sm:items-center sm:justify-between">
        <span>© Mahadi Hasan. All rights reserved.</span>
        <Link href="/#hero" className="snake-hover snake-hover-fast inline-flex w-fit items-center gap-2 transition-colors hover:text-[#FFFBD4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A90E02]">
          Back to top <ArrowUp aria-hidden="true" className="h-3.5 w-3.5 text-[#A90E02]" />
        </Link>
      </div>
    </footer>
  );
}
