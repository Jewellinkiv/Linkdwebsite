"use client";
import CfoDemo from "./CfoDemo";
import { useRef, useState, type KeyboardEvent } from "react";
import { cfoTopics } from "./content";
import styles from "./cfo.module.css";

export default function CfoExplorer() {
  const [active, setActive] = useState(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number;
    if (event.key === "ArrowRight") next = (index + 1) % cfoTopics.length;
    else if (event.key === "ArrowLeft") next = (index - 1 + cfoTopics.length) % cfoTopics.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = cfoTopics.length - 1;
    else return;
    event.preventDefault();
    setActive(next);
    buttons.current[next]?.focus();
  }
  return <div className={styles.explorer}>
    <div className={styles.tabs} role="tablist" aria-label="Explore Linkd CFO capabilities">
      {cfoTopics.map((topic, index) => <button key={topic.id} id={`cfo-tab-${topic.id}`} type="button" role="tab" aria-selected={index === active} aria-controls={`cfo-panel-${topic.id}`} tabIndex={index === active ? 0 : -1} ref={node => { buttons.current[index] = node; }} onClick={() => setActive(index)} onKeyDown={event => onKeyDown(event, index)}>{topic.label}</button>)}
    </div>
    {cfoTopics.map((topic, index) => <div className={styles.topicPanel} key={topic.id} id={`cfo-panel-${topic.id}`} role="tabpanel" aria-labelledby={`cfo-tab-${topic.id}`} hidden={index !== active} tabIndex={0}>
      <div className={styles.topicIntro}><p className={styles.eyebrow}>{topic.eyebrow}</p><h3>{topic.title}</h3><p>{topic.description}</p></div>
      <figure className={styles.topicFigure}><CfoDemo kind={topic.id} /><figcaption>{topic.caption}</figcaption><a className={styles.topicLink} href={topic.href} target="_blank" rel="noreferrer">Explore this analysis<span className={styles.srOnly}> (opens in a new tab)</span></a></figure>
      <dl className={styles.topicFeatures}>{topic.features.map(feature => <div key={feature.title}><dt>{feature.title}</dt><dd>{feature.copy}</dd></div>)}</dl>
    </div>)}
  </div>;
}
