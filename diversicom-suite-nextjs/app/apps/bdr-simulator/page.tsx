
"use client";
import React, { useMemo, useState } from "react";
import { Sparkles, ShieldAlert, Server, DollarSign } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from "recharts";
const TIERS=[{key:'archiveVault',name:'ArchiveVault',rtoHours:14*24,rpoHours:24,blurb:'Long‑term archival. Lowest cost, highest downtime risk.'},{key:'rapidRestore',name:'RapidRestore',rtoHours:72,rpoHours:4,blurb:'Faster recovery with frequent restore points.'}] as const;
const SAFEGUARD={enabledLabel:'SafeGuard on',disabledLabel:'SafeGuard off',rtoMultiplier:0.4,rpoMultiplier:0.2};
const SCENARIOS=[{key:'ransomware',name:'Ransomware',detectionHours:12,description:'Encryption event halts key systems before restore can begin.'},{key:'serverLoss',name:'Server loss',detectionHours:1,description:'Hardware failure or cloud instance loss.'}] as const;
function currency(n:number){ return n.toLocaleString(undefined,{style:'currency',currency:'USD',maximumFractionDigits:0}); }
export default function Page(){ const [scenario,setScenario]=useState<typeof SCENARIOS[number]['key']>('ransomware'); const [useSafeguard,setUseSafeguard]=useState(true); const [dtph,setDtph]=useState(5000); const [ppl,setPpl]=useState(25); const [rate,setRate]=useState(60); const [rwf,setRwf]=useState(0.5);
  const sel=SCENARIOS.find(s=>s.key===scenario)!;
  const results=useMemo(()=> TIERS.map(tier=>{ const rto=(useSafeguard?tier.rtoHours*SAFEGUARD.rtoMultiplier:tier.rtoHours)+sel.detectionHours; const rpo=useSafeguard?tier.rpoHours*SAFEGUARD.rpoMultiplier:tier.rpoHours; const downtimeHours=rto; const downtimeCost=dtph*downtimeHours; const reworkHours=rpo*ppl*rwf; const reworkCost=reworkHours*rate; const total=downtimeCost+reworkCost; return {name:tier.name,downtimeCost,reworkCost,total,rto,rpo,blurb:tier.blurb}; }),[dtph,ppl,rate,rwf,sel,useSafeguard]);
  const chart=results.map(r=>({name:r.name,Downtime:Math.round(r.downtimeCost),'Rework (RPO)':Math.round(r.reworkCost),Total:Math.round(r.total)}));
  return (<div className="mx-auto max-w-6xl p-6"><div className="mb-6 flex items-center gap-3"><Sparkles className="h-6 w-6"/><h1 className="text-2xl font-semibold">RPO/RTO Simulator</h1></div>
    <div className="grid gap-6 md:grid-cols-3">
      <div className="card p-4 md:col-span-2"><div className="mb-2 font-semibold flex items-center gap-2"><ShieldAlert className="h-5 w-5"/> Scenario</div>
        <div className="grid gap-3 md:grid-cols-2">{SCENARIOS.map(s=>(<label key={s.key} className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3 ${scenario===s.key?'border-black':'border-gray-200'}`}><input type='radio' name='scenario' className='mt-1' checked={scenario===s.key} onChange={()=>setScenario(s.key)}/><div><div className='font-medium'>{s.name}</div><div className='text-sm text-gray-500'>{s.description}</div><div className='mt-1 text-xs text-gray-500'>Avg. detection: {s.detectionHours}h</div></div></label>))}</div>
        <div className="mt-4 flex items-center gap-3"><input id="sg" type="checkbox" checked={useSafeguard} onChange={e=>setUseSafeguard(e.target.checked)}/><label htmlFor="sg" className="text-sm">{useSafeguard?SAFEGUARD.enabledLabel:SAFEGUARD.disabledLabel} (cuts RTO ~{Math.round((1-SAFEGUARD.rtoMultiplier)*100)}%, RPO ~{Math.round((1-SAFEGUARD.rpoMultiplier)*100)}%)</label></div>
      </div>
      <div className="card p-4"><div className="mb-2 font-semibold flex items-center gap-2"><DollarSign className="h-5 w-5"/> Business inputs</div>
        <label className="block text-sm">Cost per hour of downtime (USD)<input type="number" className="mt-1 w-full border rounded px-2 py-1" value={dtph} onChange={e=>setDtph(parseFloat(e.target.value||'0'))}/></label>
        <label className="block text-sm mt-2">People affected<input type="number" className="mt-1 w-full border rounded px-2 py-1" value={ppl} onChange={e=>setPpl(parseInt(e.target.value||'0'))}/></label>
        <label className="block text-sm mt-2">Avg hourly rate (USD)<input type="number" className="mt-1 w-full border rounded px-2 py-1" value={rate} onChange={e=>setRate(parseFloat(e.target.value||'0'))}/></label>
        <label className="block text-sm mt-2">Rework factor per RPO hour (0–1)<input step={0.1} type="number" className="mt-1 w-full border rounded px-2 py-1" value={rwf} onChange={e=>setRwf(parseFloat(e.target.value||'0'))}/></label>
      </div>
    </div>
    <div className="card p-4 mt-6"><div className="grid gap-4 md:grid-cols-2">{results.map(r=>(<div key={r.name} className="rounded-xl border p-4"><div className="text-lg font-semibold">{r.name}</div><div className="text-sm text-gray-500 mb-2">{r.blurb}</div><div className="grid grid-cols-2 gap-3 text-sm"><div className="rounded bg-gray-100 p-3"><div className="text-xs text-gray-500">RTO</div><div className="font-medium">{Math.round(r.rto)} h</div></div><div className="rounded bg-gray-100 p-3"><div className="text-xs text-gray-500">RPO</div><div className="font-medium">{Math.round(r.rpo)} h</div></div><div className="rounded bg-gray-100 p-3"><div className="text-xs text-gray-500">Downtime cost</div><div className="font-medium">{currency(r.downtimeCost)}</div></div><div className="rounded bg-gray-100 p-3"><div className="text-xs text-gray-500">Rework cost</div><div className="font-medium">{currency(r.reworkCost)}</div></div><div className="col-span-2 rounded border p-3"><div className="text-xs text-gray-500">Total</div><div className="text-xl font-semibold">{currency(r.total)}</div></div></div></div>))}</div>
      <div className="mt-6 h-80 w-full"><ResponsiveContainer width='100%' height='100%'><BarChart data={chart}><XAxis dataKey='name' tick={{fontSize:12}}/><YAxis tickFormatter={(v)=>'$'+Math.round(Number(v)/1000)+'k'}/><Tooltip formatter={(v:number)=>'$'+Math.round(v).toLocaleString()}/><Legend/><Bar dataKey='Downtime'/><Bar dataKey='Rework (RPO)'/></BarChart></ResponsiveContainer></div>
    </div>
    <div className="mt-6 text-sm text-gray-600">Use this to explain Protect/Preserve service tiers with real numbers.</div>
  </div>);
}
