"use client";

import Link from "next/link";
import { useState } from "react";

const links = [
  { href: "/articles", label: "Latest" },
  { href: "/sleep", label: "Sleep" },
  { href: "/peptides", label: "Peptides" },
  { href: "/start-here", label: "Start Here" },
];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  return <nav aria-label="Main navigation" className="bg-navy text-white">
    <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 px-5 py-3">
      <Link href="/" className="whitespace-nowrap text-lg font-bold tracking-tight sm:text-xl" onClick={()=>setOpen(false)}>Biohacking<span className="text-accent">Unlocked</span></Link>
      <div className="hidden items-center gap-5 md:flex">
        {links.map(l=><Link href={l.href} key={l.href} className="text-sm font-medium text-white/90 hover:underline">{l.label}</Link>)}
        <Link href="/articles#search" className="flex items-center gap-2 rounded-md border border-white/25 px-3 py-2 text-sm font-medium hover:bg-white/10"><SearchIcon/>Search</Link>
      </div>
      <div className="flex items-center gap-3 md:hidden">
        <Link href="/articles#search" aria-label="Search articles" className="rounded p-2 hover:bg-white/10" onClick={()=>setOpen(false)}><SearchIcon/></Link>
        <button aria-expanded={open} aria-controls="mobile-menu" aria-label={open?"Close menu":"Open menu"} onClick={()=>setOpen(!open)} className="rounded p-2 hover:bg-white/10"><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d={open?"M6 6l12 12M6 18L18 6":"M4 6h16M4 12h16M4 18h16"}/></svg></button>
      </div>
      <div className="flex w-full justify-between gap-3 border-t border-white/15 pt-2 mt-2 md:hidden">
        {links.map(l=><Link key={l.href} href={l.href} onClick={()=>setOpen(false)} className="py-1 text-sm font-medium text-white/90 hover:underline">{l.label}</Link>)}
      </div>
      {open&&<div id="mobile-menu" className="w-full space-y-3 border-t border-white/15 pt-3 md:hidden">
        <Link href="/editorial-policy" onClick={()=>setOpen(false)} className="block text-sm">Editorial policy</Link><Link href="/best-peptide-sources" onClick={()=>setOpen(false)} className="block text-sm">Vendor Claims</Link><Link href="/about" onClick={()=>setOpen(false)} className="block text-sm">About</Link><Link href="/contact" onClick={()=>setOpen(false)} className="block text-sm">Contact</Link>
      </div>}
    </div>
  </nav>;
}
function SearchIcon(){return <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></svg>}
