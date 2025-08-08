
import { NextResponse } from 'next/server';
const sleep=(ms:number)=>new Promise(r=>setTimeout(r,ms));
async function fetchJSON(url: string){ const res=await fetch(url,{ next:{ revalidate:60 } }); if(!res.ok) throw new Error('fetch failed '+url); return res.json(); }
export async function GET(req: Request){
  const { searchParams } = new URL(req.url);
  const domain = searchParams.get('domain');
  if(!domain) return NextResponse.json({ error:'domain required' },{ status:400 });
  const result:any={ domain };
  try{ const dmarc=await fetchJSON('https://dns.google/resolve?name=_dmarc.'+domain+'&type=TXT'); result.dmarc=!!(dmarc?.Answer?.some((a:any)=>a.data.includes('v=DMARC1')));}catch{}
  try{ const spf=await fetchJSON('https://dns.google/resolve?name='+domain+'&type=TXT'); result.spf=!!(spf?.Answer?.some((a:any)=>a.data.includes('v=spf1')));}catch{}
  try{ const dkim=await fetchJSON('https://dns.google/resolve?name=default._domainkey.'+domain+'&type=TXT'); result.dkim=!!(dkim?.Answer?.some((a:any)=>a.data.includes('v=DKIM1')));}catch{}
  try{ await fetch('https://api.ssllabs.com/api/v3/analyze?host='+domain+'&fromCache=on'); await sleep(3000); const ssl=await fetchJSON('https://api.ssllabs.com/api/v3/analyze?host='+domain+'&fromCache=on'); result.tlsGrade=ssl?.endpoints?.[0]?.grade || 'Unknown'; }catch{}
  const SHODAN=process.env.SHODAN_API_KEY; if(SHODAN){ try{ const host=await fetchJSON('https://api.shodan.io/dns/resolve?hostnames='+domain+'&key='+SHODAN); const ip=host?.[domain]; if(ip){ const open=await fetchJSON('https://api.shodan.io/shodan/host/'+ip+'?key='+SHODAN); const ports=open?.ports||[]; result.rdpOpen=ports.includes(3389); result.smbOpen=ports.includes(445); } }catch{} }
  let score=100; if(!result.dmarc) score-=25; if(!result.spf) score-=15; if(!result.dkim) score-=10; if(result.tlsGrade && ['A+','A','A-'].indexOf(result.tlsGrade)===-1) score-=20; if(result.rdpOpen) score-=20; if(result.smbOpen) score-=10; result.score=Math.max(0,score);
  return NextResponse.json(result);
}
