
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Shield, Cloud, FileSpreadsheet, Sparkles, Activity, Timer } from 'lucide-react';
export default function Home() {
  const cards = [
    { href: '/apps/quote-builder', title: 'Quote Builder', desc: 'Build a clear, branded estimate — email it and download as PDF.', icon: FileSpreadsheet },
    { href: '/apps/azure-tco', title: 'Azure TCO Comparator', desc: 'See cost differences between public cloud and Diversicom Ascend.', icon: Cloud },
    { href: '/apps/security-check', title: 'Security Posture Quick‑Check', desc: 'Check email security and internet exposure — no agent required.', icon: Shield },
    { href: '/apps/compliance', title: 'Compliance Readiness', desc: 'Self‑assess HIPAA, FINRA, PCI and get a gap report.', icon: Activity },
    { href: '/apps/bdr-simulator', title: 'RPO/RTO Simulator', desc: 'Estimate downtime cost across recovery tiers and SafeGuard impact.', icon: Timer },
    { href: '/apps/ai-readiness', title: 'AI Readiness Finder', desc: 'Identify automation wins and time savings.', icon: Sparkles },
  ];
  return (<div>
    <div className="card p-6 md:p-10 mb-6 flex items-center gap-6">
      <Image src="/dcomlogo5.png" alt="Diversicom" width={90} height={90} className="rounded" />
      <div><h1 className="text-2xl md:text-3xl font-semibold">See the business value — fast.</h1>
      <p className="text-gray-600 max-w-2xl">These short, executive‑friendly tools translate tech into dollars, risk, and time saved.</p></div>
    </div>
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {cards.map((c)=> (<Link key={c.href} href={c.href} className="card p-5 hover:shadow transition-shadow">
        <div className="flex items-center justify-between"><div className="flex items-center gap-3"><c.icon className="h-6 w-6 text-[color:var(--brand-navy)]" /><div className="font-semibold">{c.title}</div></div><ArrowRight className="h-5 w-5 text-gray-400" /></div>
        <p className="mt-2 text-sm text-gray-600">{c.desc}</p></Link>))}
    </div>
  </div>);
}
