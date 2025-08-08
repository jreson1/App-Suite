
"use client";
import { useMemo, useState } from "react";
import { Info } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from "recharts";
const COST = { azure:{ vcpu:35, gbRam:7, storageGb:0.09, egressGb:0.08, overheadPct:0.15 }, ascend:{ baseDiscountPct:0.45, storageGb:0.05, egressGb:0.02, mgmtPct:0.10 } };
export default function AzureTco(){
  const [vcpu,setVcpu]=useState(32); const [ram,setRam]=useState(128); const [storage,setStorage]=useState(2000); const [egress,setEgress]=useState(200); const [migrationOneTime,setMigrationOneTime]=useState(5000);
  const costs=useMemo(()=>{ const az=(vcpu*COST.azure.vcpu)+(ram*COST.azure.gbRam)+(storage*COST.azure.storageGb)+(egress*COST.azure.egressGb); const azTotal=az*(1+COST.azure.overheadPct); const ascendInfra=azTotal*(1-COST.ascend.baseDiscountPct); const ascend=ascendInfra+(ascendInfra*COST.ascend.mgmtPct); const savings=Math.max(0,azTotal-ascend); const savingsPct=azTotal?Math.round((savings/azTotal)*100):0; const breakevenMonths=savings?Math.ceil(migrationOneTime/savings):undefined; return { azTotal, ascend, savingsPct, breakevenMonths }; },[vcpu,ram,storage,egress,migrationOneTime]);
  const chart=[{name:'Azure‑like public cloud',Monthly:Math.round(costs.azTotal)},{name:'Diversicom Ascend',Monthly:Math.round(costs.ascend)}];
  return (<div className="card p-5"><h1 className="text-xl font-semibold mb-1">Azure TCO Comparator</h1><p className="text-sm text-gray-600 mb-4">Estimate monthly run‑rate for public cloud vs. Diversicom Ascend private cloud.</p>
    <div className="grid gap-4 md:grid-cols-2">
      <div className="space-y-3">
        <label className="block text-sm">vCPU<input type="range" min={4} max={256} step={4} value={vcpu} onChange={e=>setVcpu(parseInt(e.target.value))} className="w-full"/><div className="text-xs text-gray-500">{vcpu} vCPU</div></label>
        <label className="block text-sm">RAM (GB)<input type="range" min={8} max={1024} step={8} value={ram} onChange={e=>setRam(parseInt(e.target.value))} className="w-full"/><div className="text-xs text-gray-500">{ram} GB</div></label>
        <label className="block text-sm">Storage (GB)<input type="range" min={100} max={10000} step={100} value={storage} onChange={e=>setStorage(parseInt(e.target.value))} className="w-full"/><div className="text-xs text-gray-500">{storage} GB</div></label>
        <label className="block text-sm">Data egress per month (GB)<input type="range" min={0} max={5000} step={50} value={egress} onChange={e=>setEgress(parseInt(e.target.value))} className="w-full"/><div className="text-xs text-gray-500">{egress} GB</div></label>
        <label className="block text-sm">One‑time migration services (USD)<input type="number" value={migrationOneTime} onChange={e=>setMigrationOneTime(parseInt(e.target.value||'0'))} className="w-full border rounded px-2 py-1"/></label>
      </div>
      <div className="space-y-3">
        <div className="card p-4"><div className="text-xs text-gray-500">Estimated monthly (Ascend)</div><div className="text-2xl font-semibold">${Math.round(costs.ascend).toLocaleString()}</div><div className="mt-2 text-sm"><span className="badge border-[color:var(--brand-navy)]">Savings: {costs.savingsPct}%</span>{costs.breakevenMonths? <span className="badge border-gray-300 ml-2">Break‑even: ~{costs.breakevenMonths} mo</span>:null}</div></div>
        <div className="h-64"><ResponsiveContainer width="100%" height="100%"><BarChart data={chart}><XAxis dataKey="name" tick={{fontSize:12}}/><YAxis tickFormatter={(v)=>"$"+Math.round(Number(v)/1000)+"k"}/><Tooltip formatter={(v:number)=>"$"+Math.round(v).toLocaleString()}/><Legend/><Bar dataKey="Monthly"/></BarChart></ResponsiveContainer></div>
        <div className="text-xs text-gray-500 flex gap-2"><Info className="h-4 w-4"/> Methodology: retail estimates for compute, memory, storage and egress with a 15% overhead. Ascend modeled as bundled private cloud with management. Adjust assumptions as needed.</div>
      </div>
    </div>
  </div>);
}
