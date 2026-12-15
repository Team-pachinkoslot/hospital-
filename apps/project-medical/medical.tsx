'use client';
import {useEffect,useRef,useState,type FormEvent} from 'react';
import {cases,labels,type Team} from '../../fixtures/medical/cases';
import './medical.css';
const storage='project-medical-v1';
export default function Medical(){
 const [team,setTeam]=useState<Team>('BLUE');const [id,setId]=useState('B01');const [done,setDone]=useState<string[]>([]);const [ready,setReady]=useState(false);const [cmd,setCmd]=useState('');const [output,setOutput]=useState<string[]>(['PROJECT MEDICAL / 模擬ターミナル','help で利用可能なコマンドを確認できます。']);const [answer,setAnswer]=useState('');const [hint,setHint]=useState(false);const [message,setMessage]=useState('');const [busy,setBusy]=useState(false);const active=cases.find(c=>c.id===id)!;const terminal=useRef<HTMLDivElement>(null);const requestId=useRef(0);
 useEffect(()=>{try{const saved=JSON.parse(localStorage.getItem(storage)||'[]');if(Array.isArray(saved))setDone(saved.filter((x):x is string=>typeof x==='string'&&cases.some(c=>c.id===x)));}catch{}setReady(true)},[]);
 useEffect(()=>{if(ready)try{localStorage.setItem(storage,JSON.stringify(done))}catch{}},[done,ready]);
 useEffect(()=>{if(terminal.current)terminal.current.scrollTop=terminal.current.scrollHeight},[output]);
 function select(next:string){requestId.current++;setBusy(false);setId(next);setOutput(['PROJECT MEDICAL / '+next,'help または ls で調査を開始してください。']);setCmd('');setAnswer('');setHint(false);setMessage('')}
 function run(e:FormEvent){
  e.preventDefault();
  const line=cmd.trim();
  if(!line)return;
  setCmd('');
  if(line==='clear'){setOutput([]);return}
  const [verb,...args]=line.split(/\s+/);
  const fileContent=(filename:string)=>Object.prototype.hasOwnProperty.call(active.files,filename)?active.files[filename]:undefined;
  let result='未対応のコマンドです。help を入力してください。';
  if(line==='help')result='help  コマンド一覧\nls  証拠ファイル一覧\ncat <filename>  ファイル全体を表示\ngrep <keyword> <filename>  一致する行を検索\nhead <filename> [行数]  先頭を表示\ntail <filename> [行数]  末尾を表示\nwc -l <filename>  行数を表示\nstatus  演習状況\nclear  表示クリア';
  else if(line==='ls')result=Object.keys(active.files).join('\n');
  else if(verb==='cat'&&args.length===1)result=Object.prototype.hasOwnProperty.call(active.files,args[0])?active.files[args[0]]:'ファイルが見つかりません。';
  else if(verb==='grep'&&args.length===2){
   const content=fileContent(args[1]);
   if(content===undefined)result='ファイルが見つかりません。';
   else{
    const matches=content.split(/\r?\n/).flatMap((text,index)=>text.toLowerCase().includes(args[0].toLowerCase())?[`${index+1}:${text}`]:[]);
    result=matches.length?matches.join('\n'):'一致する行はありません。';
   }
  }
  else if((verb==='head'||verb==='tail')&&(args.length===1||args.length===2)){
   const content=fileContent(args[0]);
   const count=args.length===2?Number(args[1]):10;
   if(content===undefined)result='ファイルが見つかりません。';
   else if(!Number.isInteger(count)||count<1||count>50)result='行数は1から50の整数で指定してください。';
   else{
    const lines=content.split(/\r?\n/);
    result=(verb==='head'?lines.slice(0,count):lines.slice(-count)).join('\n');
   }
  }
  else if(verb==='wc'&&args.length===2&&args[0]==='-l'){
   const content=fileContent(args[1]);
   result=content===undefined?'ファイルが見つかりません。':`${content.split(/\r?\n/).length} ${args[1]}`;
  }
  else if(line==='status')result=`${active.id} / ${active.title} / ${done.includes(id)?'クリア済み':'調査中'}`;
  setOutput(old=>[...old,'medical@lab:~$ '+line,result]);
 }
 async function submit(e:FormEvent){e.preventDefault();if(!answer.trim()||busy)return;const seq=++requestId.current;setBusy(true);setMessage('');try{const res=await fetch('/api/medical/check',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id,answer})});if(!res.ok)throw Error();const data=await res.json();if(seq!==requestId.current)return;if(data.correct){setDone(old=>old.includes(id)?old:[...old,id]);setMessage('正解です。演習をクリアしました。')}else setMessage('不正解です。証拠をもう一度確認してください。')}catch{if(seq===requestId.current)setMessage('判定APIに接続できません。再度お試しください。')}finally{if(seq===requestId.current)setBusy(false)}}
 function download(file:string){const url=URL.createObjectURL(new Blob([active.files[file]],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download=file;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
 const xp=cases.filter(c=>done.includes(c.id)).reduce((s,c)=>s+c.xp,0);
 return <div className="pm"><div className="pm-head"><div><div className="pm-kicker">ICS LAB / MEDICAL SECURITY</div><h1>PROJECT MEDICAL</h1><p>医療情報システムの調査・防御・復旧演習</p></div><div className="pm-live">● ブラウザ模擬環境</div></div><div className="pm-metrics"><div><small>演習進捗</small><strong>{done.length} / {cases.length}</strong></div><div><small>獲得 XP</small><strong>{xp}</strong></div><div><small>現在の演習</small><strong>{id}</strong></div></div><div className="pm-notice">i　すべて架空のデータです。模擬ターミナルは実際のOSコマンドを実行しません。</div><div className="pm-tabs">{(['RED','BLUE'] as const).map(t=><button key={t} className={team===t?'active '+t.toLowerCase():''} onClick={()=>{setTeam(t);select(cases.find(c=>c.team===t)!.id)}}>{t} TEAM <span>{t==='RED'?'資産・リスク調査':'検知・対応・復旧'}</span></button>)}</div><div className="pm-work"><aside className="pm-panel pm-stages"><h2>演習ステージ</h2>{cases.filter(c=>c.team===team).map(c=><button key={c.id} className={id===c.id?'selected':''} onClick={()=>select(c.id)}><small>{c.id} / {labels[c.level]} {done.includes(c.id)?' / ✓ 完了':''}</small><strong>{c.title}</strong><span>{c.xp} XP</span></button>)}</aside><section className="pm-panel"><div className="pm-kicker">STAGE {active.id} / {labels[active.level]}</div><h2>{active.title}</h2><p>{active.summary}</p><div className="pm-terminal"><div className="pm-terminal-head"><span>●　medical@lab</span><span>SIMULATED SHELL</span></div><div ref={terminal} className="pm-output" aria-live="polite">{output.map((s,i)=><pre key={i}>{s}</pre>)}</div><form onSubmit={run}><label htmlFor="pm-command">$</label><input id="pm-command" value={cmd} onChange={e=>setCmd(e.target.value)} placeholder="help" autoComplete="off"/><button type="submit">実行</button></form></div><div className="pm-file-head">証拠ファイル <small>クリックで取得</small></div><div className="pm-files">{Object.keys(active.files).map(f=><button key={f} onClick={()=>download(f)}>↓ {f}</button>)}</div><div className="pm-task"><div className="pm-kicker">TASK / ANSWER</div><h3>{active.question}</h3><form onSubmit={submit}><input aria-label="回答" value={answer} onChange={e=>setAnswer(e.target.value)} placeholder="回答を入力" maxLength={120}/><button disabled={busy||!answer.trim()}>{busy?'判定中':'回答を提出'}</button></form><p role="status" className={done.includes(id)?'pm-ok':''}>{message}</p><button className="pm-link" onClick={()=>setHint(!hint)}>{hint?'ヒントを閉じる':'ヒントを見る'}</button>{hint&&<p>{active.hint}</p>}{done.includes(id)&&<div className="pm-explanation"><strong>✓ クリア / 解説</strong><p>{active.explanation}</p></div>}</div></section></div><div className="pm-bottom"><span>進捗はこのブラウザに保存されます。</span><button className="pm-link" onClick={()=>{if(window.confirm('全演習の進捗を初期化しますか？')){setDone([]);select(id)}}}>進捗を初期化</button></div></div>
}
