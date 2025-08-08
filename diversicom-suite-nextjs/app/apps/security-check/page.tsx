
"use client";
import { useState } from "react";
import { Loader2 } from "lucide-react";
export default function SecurityCheck(){
  const [domain,setDomain]=useState('example.com'); const [res,setRes]=useState<any>(null); const [loading,setLoading]=useState(false);
  async function run(){ setLoading(true); setRes(null); const r=await fetch('/api/security-check?domain='+encodeURIComponent(domain)); const j=await r.json(); setRes(j); setLoading(false); }
  return (<div className="card p-5"><h1 className="text-xl font-semibold mb-1">Security Posture Quick‑Check</h1><p className="text-sm text-gray-600 mb-3">A quick look at email security and basic exposure — no agent required.</p>
    <div className="flex gap-2 mb-4"><input className="border rounded px-3 py-2 w-full" value={domain} onChange={e=>setDomain(e.target.value)}/><button className="btn btn-primary" onClick={run} disabled={loading}>{loading?<Loader2 className='h-4 w-4 animate-spin'/>:'Run check'}</button></div>
    {res && (<div className="grid gap-3 md:grid-cols-2">
      <div className="card p-4"><div className="font-semibold mb-2">Email security</div><div className="text-sm">DMARC: <b>{res.dmarc?'Present':'Missing'}</b></div><div className="text-sm">SPF: <b>{res.spf?'Present':'Missing'}</b></div><div className="text-sm">DKIM: <b>{res.dkim?'Present':'Missing'}</b></div></div>
      <div className="card p-4"><div className="font-semibold mb-2">Web/TLS</div><div className="text-sm">TLS grade: <b>{res.tlsGrade||'Unknown'}</b></div>{"rdpOpen" in res && <div className="text-sm">RDP exposed: <b>{res.rdpOpen?'Yes':'No'}</b></div>}{ "smbOpen" in res && <div className="text-sm">SMB exposed: <b>{res.smbOpen?'Yes':'No'}</b></div>}</div>
      <div className="md:col-span-2 card p-4"><div className="font-semibold mb-2">Plain‑English summary</div><p className="text-sm text-gray-700">Overall score: <b>{res.score}/100</b>. {res.score>=80?'Good fundamentals — a few tune‑ups recommended.':'We found potential gaps worth addressing.'}</p><div className="mt-3 text-xs text-gray-500">Note: External checks only — full assessments use authenticated scans and policies.</div></div>
      <div className="md:col-span-2"><div className="flex gap-2"><input className="border rounded px-3 py-2 w-full" placeholder="Work email to receive the report" id="email"/><button className="btn btn-ghost" onClick={async()=>{ const email=(document.getElementById('email') as HTMLInputElement).value; await fetch('/api/lead',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({type:'security-check',domain,email,res})}); alert('Thanks! We’ll email your report and next steps.'); }}>Email me this report</button></div></div>
    </div>)}
  </div>);
}
