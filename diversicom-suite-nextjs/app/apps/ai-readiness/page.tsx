
"use client";
import { useMemo, useState } from "react";
import { CheckCircle } from "lucide-react";
const QUESTIONS=[
  { key:'repetitive', q:'We repeat digital tasks (copy/paste, renaming files, routing emails).'},
  { key:'docs', q:'We manually process documents (invoices, PDFs, forms).'},
  { key:'approvals', q:'Approvals and exceptions are manual or slow.'},
  { key:'kb', q:'We have a searchable knowledge base or SOPs.'},
  { key:'data', q:'Our data is reasonably clean and structured.'},
  { key:'sponsor', q:'We have an internal sponsor for efficiency wins.'},
];
export default function Ai(){ const [vals,setVals]=useState<Record<string,number>>({}); const total=useMemo(()=>Object.values(vals).reduce((s,v)=>s+v,0),[vals]); const score=Math.round((total/(QUESTIONS.length*5))*100);
  return (<div className="card p-5"><h1 className="text-xl font-semibold mb-1">AI Readiness Finder</h1><p className="text-sm text-gray-600 mb-4">A quick view of where automation could free up time each month.</p>
    <div className="space-y-3">{QUESTIONS.map((q,i)=>(<div key={q.key} className="card p-4"><div className="font-medium">{i+1}. {q.q}</div><input type="range" min={0} max={5} step={1} defaultValue={0} onChange={e=>setVals({...vals,[q.key]:parseInt(e.target.value)})} className="w-full mt-2"/><div className="text-xs text-gray-500">0 = never, 5 = constantly</div></div>))}</div>
    <div className="mt-4 flex items-center justify-between"><div className="text-sm">Readiness: <b>{score}%</b></div><button className="btn btn-primary" onClick={()=>{ const email=prompt('Email to book a consult and receive your plan?'); if(!email) return; fetch('/api/lead',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({type:'ai-readiness',score,vals,email})}); alert('Thanks! We\'ll reach out to book a consult.'); }}><CheckCircle className="h-4 w-4 mr-2"/> Get a prioritized plan</button></div>
  </div>);
}
