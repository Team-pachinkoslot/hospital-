'use client';
import Link from 'next/link';
import {useEffect,useState} from 'react';
import {readSession} from './resume';
import {labels,type Case} from '../../fixtures/medical/cases';

export default function HomeActions(){
  const [stage,setStage]=useState<Case>();
  useEffect(()=>{
    const refresh=()=>setStage(readSession()?.stage);
    refresh();
    window.addEventListener('pageshow',refresh);
    window.addEventListener('storage',refresh);
    return ()=>{
      window.removeEventListener('pageshow',refresh);
      window.removeEventListener('storage',refresh);
    };
  },[]);
  if(!stage) return <Link className="button" href="/labs">演習一覧を見る　→</Link>;
  return <div className="resume">
    <p>前回の演習　{stage.team} TEAM · {labels[stage.level]}</p>
    <strong>{stage.id}　{stage.title}</strong>
    <div>
      <Link className="button" href="/medical">続きから始める　→</Link>
      <Link className="text-link" href="/labs">演習一覧を見る</Link>
    </div>
  </div>;
}
