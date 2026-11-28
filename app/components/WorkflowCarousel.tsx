"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import DeviceFrame from "./DeviceFrame";
import type { PreviewWorkflow } from "./SystemPreview";
import styles from "./WorkflowCarousel.module.css";

export type WorkflowScene = {
  label: string;
  title: string;
  copy: string;
  preview?: PreviewWorkflow;
  image?: string;
  width?: number;
  height?: number;
  device?: "mac" | "ipad" | "ipad-landscape";
};

export default function WorkflowCarousel({ id, label, scenes }: { id: string; label: string; scenes: WorkflowScene[] }) {
  const [active, setActive] = useState(0);
  const touch = useRef<{x:number;y:number} | null>(null);
  const select = (index: number) => setActive((index + scenes.length) % scenes.length);
  return <div className={styles.carousel} role="region" aria-roledescription="carousel" aria-label={label}>
    <div className={styles.visualStack} onPointerDown={event => { if (event.pointerType === "touch") touch.current = {x:event.clientX,y:event.clientY}; }} onPointerCancel={() => {touch.current=null;}} onPointerUp={event => {
      if (!touch.current) return;
      const dx=event.clientX-touch.current.x, dy=event.clientY-touch.current.y;
      touch.current=null;
      if (Math.abs(dx)>60 && Math.abs(dx)>Math.abs(dy)*1.5) select(active+(dx<0?1:-1));
    }}>
      {scenes.map((scene,index)=><article className={`${styles.visual} ${active===index?styles.current:""}`} key={scene.label} id={`${id}-scene-${index}`} aria-hidden={active!==index} inert={active!==index} aria-label={`${index+1} of ${scenes.length}: ${scene.label}`} aria-describedby={`${id}-caption-${index}`} aria-roledescription="slide">
        <DeviceFrame kind={scene.device??"mac"} preview={scene.preview}>{scene.image ? <Image src={scene.image} alt={scene.title} width={scene.width??1800} height={scene.height??1200} loading="eager" unoptimized /> : undefined}</DeviceFrame>
      </article>)}
    </div>
    <div className={styles.captionStack}>
      {scenes.map((scene,index)=><div key={scene.label} id={`${id}-caption-${index}`} className={`${styles.copy} ${active===index?styles.current:""}`} aria-hidden={active!==index} inert={active!==index}><span className={styles.kicker}>{scene.label}</span><h3>{scene.title}</h3><p>{scene.copy}</p><span className={styles.note}>Fictional demo data</span></div>)}
    </div>
    <div className={styles.controls}>
      <button type="button" onClick={()=>select(active-1)} aria-label={`Previous ${label}`}>← <span>Previous</span></button>
      <div className={styles.dots} aria-label={`${label} slides`}>{scenes.map((scene,index)=><button key={scene.label} type="button" onClick={()=>select(index)} aria-label={`Show ${scene.label}`} aria-current={active===index?"true":undefined} aria-controls={`${id}-scene-${index}`}><span /></button>)}</div>
      <button type="button" onClick={()=>select(active+1)} aria-label={`Next ${label}`}><span>Next</span> →</button>
    </div>
    <p className="sr-only" aria-live="polite">{active+1} of {scenes.length}: {scenes[active].label}</p>
  </div>;
}
