'use client';
import {useEffect,useRef,useState,type FormEvent} from 'react';
import {cases,labels,type Team} from '../../fixtures/medical/cases';
import './medical.css';
import {readSession,saveSession} from './resume';
const storage='project-medical-v1';
export default function Medical(){
 const [team,setTeam]=useState<Team>('BLUE');const [id,setId]=useState('B01');const [done,setDone]=useState<string[]>([]);const [ready,setReady]=useState(false);const [cmd,setCmd]=useState('');const [output,setOutput]=useState<string[]>(['PROJECT MEDICAL / 模擬ターミナル','help で利用可能なコマンドを確認できます。']);const [answer,setAnswer]=useState('');const [hint,setHint]=useState(false);const [message,setMessage]=useState('');const [busy,setBusy]=useState(false);const active=cases.find(c=>c.id===id)!;const terminal=useRef<HTMLDivElement>(null);const requestId=useRef(0);
 const [tracking,setTracking]=useState(true);
 useEffect(()=>{
   const previous=readSession();
   if(previous){
     const {stage,session}=previous;
     setTeam(stage.team);
     setId(stage.id);
     setAnswer(session.answer);
     setCmd(session.cmd);
     setOutput(session.output);
     setHint(session.hint);
   }
   try{const saved=JSON.parse(localStorage.getItem(storage)||'[]');if(Array.isArray(saved))setDone(saved.filter((x):x is string=>typeof x==='string'&&cases.some(c=>c.id===x)));}catch{}setReady(true)},[]);
 useEffect(()=>{if(ready)try{localStorage.setItem(storage,JSON.stringify(done))}catch{}},[done,ready]);
 useEffect(()=>{
   if(ready && tracking)saveSession({id,answer,cmd,output,hint});
 },[ready,tracking,id,answer,cmd,output,hint]);
 useEffect(()=>{if(terminal.current)terminal.current.scrollTop=terminal.current.scrollHeight},[output]);
 function select(next:string){setTracking(true);requestId.current++;setBusy(false);setId(next);setOutput(['PROJECT MEDICAL / '+next,'help または ls で調査を開始してください。']);setCmd('');setAnswer('');setHint(false);setMessage('')}
 function run(e:FormEvent){e.preventDefault();const line=cmd.trim();if(!line)return;setCmd('');if(line==='clear'){setOutput([]);return}const [verb,...args]=line.split(/\s+/);let result='未対応のコマンドです。help を入力してください。';if(line==='help')result='help  コマンド一覧\nls    証拠ファイル一覧\ncat <filename>  ファイル表示\nstatus  演習状況\nclear  表示クリア';else if(line==='ls')result=Object.keys(active.files).join('\n');else if(verb==='cat'&&args.length===1)result=Object.prototype.hasOwnProperty.call(active.files,args[0])?active.files[args[0]]:'ファイルが見つかりません。';else if(line==='status')result=`${active.id} / ${active.title} / ${done.includes(id)?'クリア済み':'調査中'}`;setOutput(old=>[...old,'medical@lab:~$ '+line,result]);}
 async function submit(e:FormEvent){e.preventDefault();if(!answer.trim()||busy)return;const seq=++requestId.current;setBusy(true);setMessage('');try{const res=await fetch('/api/medical/check',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id,answer})});if(!res.ok)throw Error();const data=await res.json();if(seq!==requestId.current)return;if(data.correct){setDone(old=>old.includes(id)?old:[...old,id]);setMessage('正解です。演習をクリアしました。')}else setMessage('不正解です。証拠をもう一度確認してください。')}catch{if(seq===requestId.current)setMessage('判定APIに接続できません。再度お試しください。')}finally{if(seq===requestId.current)setBusy(false)}}
 function download(file:string){const url=URL.createObjectURL(new Blob([active.files[file]],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download=file;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
 const xp=cases.filter(c=>done.includes(c.id)).reduce((s,c)=>s+c.xp,0);
 const reset=()=>{if(window.confirm('全演習の進捗を初期化しますか？')){setDone([]);setTeam("BLUE");select("B01");setTracking(false);saveSession(null)}};
 return <div className="pm">
  <header className="pm-head">
   <div className="pm-title">
    <div className="pm-kicker">ICS LAB / MEDICAL SECURITY</div>
    <h1>PROJECT MEDICAL <span>医療情報システムの調査・防御・復旧演習</span></h1>
   </div>
   <dl className="pm-stats">
    <div><dt>進捗</dt><dd>{done.length} / {cases.length}</dd></div>
    <div><dt>XP</dt><dd>{xp}</dd></div>
    <div><dt>演習</dt><dd>{id}</dd></div>
   </dl>
   <p className="pm-notice"><span className="pm-live">● ブラウザ模擬環境</span>すべて架空のデータです。模擬ターミナルは実際のOSコマンドを実行しません。</p>
  </header>
  <nav className="pm-select" aria-label="演習ステージの選択">
   <div className="pm-tabs" role="group" aria-label="チーム">{(['RED','BLUE'] as const).map(t=><button key={t} aria-pressed={team===t} className={team===t?'active '+t.toLowerCase():''} onClick={()=>{setTeam(t);select(cases.find(c=>c.team===t)!.id)}}>{t} TEAM<span>{t==='RED'?'資産・リスク調査':'検知・対応・復旧'}</span></button>)}</div>
   <div className="pm-stages">{cases.filter(c=>c.team===team).map((c,i)=><button key={c.id} aria-current={id===c.id?'step':undefined} className={id===c.id?'selected':''} onClick={()=>select(c.id)}><b>{String(i+1).padStart(2,'0')}</b><div><small>{c.id} / {labels[c.level]} / {c.xp} XP</small><strong>{c.title}</strong></div>{done.includes(c.id)&&<i aria-label="完了">✓</i>}</button>)}</div>
  </nav>
  <div className="pm-work">
   <section className="pm-brief" aria-labelledby="pm-stage-title">
    <div className="pm-kicker">STAGE {active.id} / {labels[active.level]}</div>
    <h2 id="pm-stage-title">{active.title}</h2>
    <p className="pm-summary">{active.summary}</p>
    <div className="pm-question"><span>問題</span><h3>{active.question}</h3></div>
    <div className="pm-file-head">証拠ファイル <small>クリックで取得 / ターミナルで cat ファイル名 でも表示</small></div>
    <div className="pm-files">{Object.keys(active.files).map(f=><button key={f} onClick={()=>download(f)}>↓ {f}</button>)}</div>
   </section>
   <div className="pm-terminal"><div className="pm-terminal-head"><span>●　medical@lab</span><span>SIMULATED SHELL</span></div><div ref={terminal} className="pm-output" aria-live="polite">{output.map((s,i)=><pre key={i}>{s}</pre>)}</div><form onSubmit={run}><label htmlFor="pm-command">$</label><input id="pm-command" value={cmd} onChange={e=>{setTracking(true);setCmd(e.target.value)}} placeholder="help" autoComplete="off"/><button type="submit">実行</button></form></div>
   <section className="pm-task" aria-label="回答">
    <div className="pm-kicker">ANSWER</div>
    <form onSubmit={submit}><input aria-label="回答" value={answer} onChange={e=>{setTracking(true);setAnswer(e.target.value)}} placeholder="回答を入力" maxLength={120}/><button disabled={busy||!answer.trim()}>{busy?'判定中':'回答を提出'}</button></form>
    <p role="status" className={done.includes(id)?'pm-ok':''}>{message}</p>
    <button className="pm-link" onClick={()=>{setTracking(true);setHint(!hint)}}>{hint?'ヒントを閉じる':'ヒントを見る'}</button>{hint&&<p className="pm-hint">{active.hint}</p>}
    {done.includes(id)&&<div className="pm-explanation"><strong>✓ クリア / 解説</strong><p>{active.explanation}</p></div>}
   </section>
  </div>
  <div className="pm-bottom"><span>進捗と最後の演習の下書き・履歴はこのブラウザに保存されます。</span><button className="pm-reset" onClick={reset}>進捗を初期化</button></div>
 </div>
}
