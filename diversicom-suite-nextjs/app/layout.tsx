
import './globals.css';
import Link from 'next/link';
import Image from 'next/image';
export const metadata = { title: "Diversicom • Business Value Apps", description: "Executive-friendly tools that show the value of Diversicom services." };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body className="text-gray-900">
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b">
      <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <Image src="/dcomlogo4.png" alt="Diversicom" width={40} height={40} className="rounded" />
          <div className="font-semibold text-[color:var(--brand-navy)] leading-tight">Diversicom <span className="font-normal text-gray-500">Value Apps</span></div>
        </Link>
        <nav className="hidden md:flex gap-5 text-sm">
          <Link href="/apps/quote-builder" className="hover:underline">Quote Builder</Link>
          <Link href="/apps/azure-tco" className="hover:underline">Azure TCO</Link>
          <Link href="/apps/security-check" className="hover:underline">Security Check</Link>
          <Link href="/apps/compliance" className="hover:underline">Compliance</Link>
          <Link href="/apps/bdr-simulator" className="hover:underline">RPO/RTO</Link>
          <Link href="/apps/ai-readiness" className="hover:underline">AI Readiness</Link>
        </nav>
      </div>
    </header>
    <main className="mx-auto max-w-7xl p-4 md:p-6">{children}</main>
    <footer className="mx-auto max-w-7xl px-4 pb-10 pt-6 text-xs text-gray-500">© {new Date().getFullYear()} Diversicom Corp. — Technology Management</footer>
  </body></html>);
}
