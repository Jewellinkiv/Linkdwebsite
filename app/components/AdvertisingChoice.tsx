"use client";
import {useEffect,useState} from "react";
import {usePathname,useSearchParams} from "next/navigation";
import {CONSENT_KEY,chooseAdvertising,safePixelPage,trackPage} from "../../integrations/meta-pixel.mjs";
export default function AdvertisingChoice(){
  const pathname=usePathname(),search=useSearchParams();
  const [visible,setVisible]=useState(false),[eligible,setEligible]=useState(false);
  useEffect(()=>{const allowed=safePixelPage(window.location.href);setEligible(allowed);try{setVisible(allowed&&!localStorage.getItem(CONSENT_KEY));}catch{setVisible(allowed)}trackPage()},[pathname,search]);
  function choose(value:string){chooseAdvertising(value);setVisible(false)}
  if(!eligible)return null;
  if(!visible)return <button type="button" onClick={()=>setVisible(true)} style={{position:"fixed",bottom:8,left:8,zIndex:40,fontSize:11,padding:"4px 8px",borderRadius:6,background:"#fff",color:"#253b60",border:"1px solid #dbe1eb"}}>Privacy choices</button>;
  return <aside aria-label="Advertising privacy choices" style={{position:"fixed",bottom:16,left:16,right:16,maxWidth:480,zIndex:1000,padding:20,background:"white",color:"#17213a",border:"1px solid #dbe1eb",borderRadius:14,boxShadow:"0 8px 35px #10204022"}}><strong>Help us improve our ads?</strong><p style={{fontSize:14,margin:"8px 0 14px"}}>With your permission, Meta receives website visits and successful inquiry events to measure our Facebook and Instagram ads. Your forms work either way. <a href="/legal#privacy">Privacy policy</a></p><div style={{display:"flex",gap:10}}><button className="button button-secondary" onClick={()=>choose('decline')}>No thanks</button><button className="button button-primary" onClick={()=>choose('allow')}>Allow advertising cookies</button></div></aside>
}
