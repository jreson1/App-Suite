
"use client";
import { useMemo, useState } from "react";
import { ShieldCheck } from "lucide-react";
import jsPDF from "jspdf";
type Line = { name: string; qty: number; price: number; category?: string };
const PRESETS: Record<string, Partial<Record<string, boolean>>> = {
  HIPAA: { "Cyber+": true, "vCISO": true, "BDR SafeGuard": true },
  FINRA: { "Cyber+": true, "vCISO": true, "BDR SafeGuard": true },
  "PCI-DSS": { "Cyber+": true, "BDR SafeGuard": true },
};
export default function QuoteBuilder() {
  const [lines, setLines] = useState<Line[]>([
    { name: "Managed IT (per user)", qty: 25, price: 85, category: "Core" },
    { name: "Cyber+ bundle (per user)", qty: 25, price: 35, category: "Security" },
    { name: "SafeGuard BDR (per server)", qty: 3, price: 180, category: "Protect/Preserve" },
  ]);
  const [gating, setGating] = useState<{open:boolean; name?:string; email?:string; company?:string}>({open:false});
  const [toggles, setToggles] = useState<Record<string, boolean>>({"Cyber+":true,"vCISO":false,"BDR SafeGuard":true});
  const subtotal = useMemo(()=> lines.reduce((s,l)=> s + (l.qty*l.price), 0), [lines]);
  function addLine(){ setLines([...lines, { name:"Custom line", qty:1, price:0 }]); }
  function setPreset(key: keyof typeof PRESETS){ const p=PRESETS[key]; const next={...toggles}; Object.keys(next).forEach(k=> next[k]=!!p[k]); setToggles(next); }
  function downloadPDF(){ const doc=new jsPDF(); doc.setFontSize(18); doc.text("Diversicom • Quote",14,18); doc.setFontSize(11); doc.text(`Company: ${gating.company||""}`,14,28); doc.text(`Prepared for: ${gating.name||""}`,14,34); doc.text(`Email: ${gating.email||""}`,14,40); let y=52; doc.setFontSize(12); lines.forEach(l=>{ doc.text(`${l.name}  x${l.qty}  $${l.price}/mo`,14,y); y+=8; }); y+=2; doc.text(`Subtotal (monthly): $${Math.round(subtotal).toLocaleString()}`,14,y); doc.save("Diversicom-Quote.pdf"); }
  async function gateAndDownload(){ if(!gating.email||!gating.company){ setGating({...gating,open:true}); return; } try{ await fetch('/api/lead',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({type:'quote',email:gating.email,name:gating.name,company:gating.company,lines,subtotal})}); }catch{} downloadPDF(); }
  return (<div className="space-y-6"><div className="card p-5">
    <div className="flex items-center justify-between"><h1 className="text-xl font-semibold">Quote Builder</h1>
      <div className="flex gap-2">
        <button className="btn btn-ghost" onClick={()=>setPreset('HIPAA')}><ShieldCheck className="h-4 w-4 mr-2"/>HIPAA preset</button>
        <button className="btn btn-ghost" onClick={()=>setPreset('FINRA')}>FINRA preset</button>
        <button className="btn btn-ghost" onClick={()=>setPreset('PCI-DSS')}>PCI‑DSS preset</button>
      </div></div>
    <p className="text-sm text-gray-600 mt-1">Build a clear, monthly estimate. Use presets to align with common compliance needs.</p>
    <div className="mt-4 overflow-x-auto">
      <table className="w-full text-sm"><thead><tr className="text-left text-gray-500"><th className="py-2">Item</th><th>Qty</th><th>Price</th><th>Monthly</th></tr></thead>
      <tbody>{lines.map((l,idx)=>(<tr key={idx} className="border-t">
        <td className="py-2"><input className="w-full border rounded px-2 py-1" value={l.name} onChange={e=>{const v=[...lines]; v[idx].name=e.target.value; setLines(v);}}/></td>
        <td><input type="number" className="w-24 border rounded px-2 py-1" value={l.qty} onChange={e=>{const v=[...lines]; v[idx].qty=parseInt(e.target.value||'0'); setLines(v);}}/></td>
        <td><input type="number" className="w-28 border rounded px-2 py-1" value={l.price} onChange={e=>{const v=[...lines]; v[idx].price=parseFloat(e.target.value||'0'); setLines(v);}}/></td>
        <td className="text-right pr-2">${(l.qty*l.price).toLocaleString()}</td></tr>))}</tbody></table>
    </div>
    <div className="mt-3 flex items-center justify-between"><button className="btn btn-ghost" onClick={addLine}>Add line</button>
      <div className="text-right"><div className="text-xs text-gray-500">Estimated monthly total</div><div className="text-xl font-semibold">${Math.round(subtotal).toLocaleString()}</div></div></div>
    <div className="mt-4 flex gap-2"><button className="btn btn-primary" onClick={gateAndDownload}>Download Quote</button><button className="btn btn-ghost" onClick={()=>setGating({...gating,open:true})}>Share via Email</button></div>
  </div>
  {gating.open && (<div className="fixed inset-0 bg-black/40 flex items-center justify-center"><div className="card p-5 w-full max-w-md bg-white">
    <h3 className="font-semibold mb-2">Send or download your quote</h3>
    <div className="grid gap-2 text-sm">
      <input placeholder="Your name" className="border rounded px-3 py-2" value={gating.name||''} onChange={e=>setGating({...gating, name:e.target.value})}/>
      <input placeholder="Work email" className="border rounded px-3 py-2" value={gating.email||''} onChange={e=>setGating({...gating, email:e.target.value})}/>
      <input placeholder="Company" className="border rounded px-3 py-2" value={gating.company||''} onChange={e=>setGating({...gating, company:e.target.value})}/>
    </div>
    <div className="mt-3 flex gap-2 justify-end"><button className="btn btn-ghost" onClick={()=>setGating({open:false})}>Cancel</button><button className="btn btn-primary" onClick={gateAndDownload}>Continue</button></div>
    <p className="mt-2 text-xs text-gray-500">We’ll email your quote and start a short nurture sequence. Unsubscribe anytime.</p>
  </div></div>)}
  </div>);
}
