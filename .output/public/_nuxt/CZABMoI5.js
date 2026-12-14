import{a as u,Y as d,X as y,o as p,m as l}from"./Cyk86g3N.js";const c=[{title:"Silent Patient",subtitle:"電子カルテ不正閲覧",level:"Easy",xp:100,glyph:"▤",scenario:"深夜に大量のカルテ閲覧が発生しました。操作ログを調査してください。",evidence:`time,user,action,records
09:12,STAFF001,READ,1
02:14,STAFF003,READ,128
15:02,STAFF004,UPDATE,1`,tasks:[["不審な職員ID","STAFF003"],["閲覧件数","128"]],hint:"深夜の閲覧件数に注目。",summary:"担当患者との関係や緊急診療の有無も確認し、閲覧権限と監査ログを見直す。"},{title:"Locked Ward",subtitle:"ランサムウェア被害調査",level:"Medium",xp:250,glyph:"▣",scenario:"共有フォルダの異常を調査してください。",evidence:`10:01 backup OK
10:12 process P-42 files_changed=420
10:13 extension=.locked
10:15 backup FAILED`,tasks:[["異常なプロセスID","P-42"],["変更後の拡張子",".locked"]],hint:"短時間の大量変更を確認。",summary:"疑わしい端末を隔離し、証拠を保全して検証済みバックアップから復旧する。"},{title:"False Record",subtitle:"診療記録の整合性調査",level:"Medium",xp:250,glyph:"≠",scenario:"信頼済みの照合結果と監査ログを比較してください。",evidence:`record R101 integrity=OK
record R102 integrity=FAIL audit=NONE
record R103 integrity=OK`,tasks:[["整合性異常の記録ID","R102"],["監査履歴の状態","NONE"]],hint:"FAIL の行を確認。",summary:"署名付き監査記録と独立した整合性情報を保護し、正規更新か確認する。"},{title:"Ghost Staff",subtitle:"アカウント乗っ取り調査",level:"Hard",xp:400,glyph:"◎",scenario:"認証イベントを調査してください。",evidence:`08:00 U12 device=PC01 SUCCESS
08:05 U12 device=PC01 LOGOUT
03:10 U12 device=NEW07 FAIL x20
03:12 U12 device=NEW07 SUCCESS`,tasks:[["疑わしいアカウント","U12"],["新規端末ID","NEW07"]],hint:"認証失敗の直後に注目。",summary:"本人確認、セッション失効、多要素認証を実施する。"},{title:"Broken Image",subtitle:"医療画像情報の漏えい調査",level:"Medium",xp:250,glyph:"▧",scenario:"架空の画像エクスポート記録を調査してください。",evidence:`IMG01 anonymized=true destination=INTERNAL
IMG02 anonymized=false destination=EXTERNAL
IMG03 anonymized=true destination=INTERNAL`,tasks:[["調査対象画像ID","IMG02"],["送信先区分","EXTERNAL"]],hint:"匿名化と送信先を比較。",summary:"画像メタデータの匿名化と送信承認を確認する。"},{title:"Code Blue",subtitle:"診療システム復旧演習",level:"Hard",xp:500,glyph:"✚",scenario:"復旧候補から検証済みのバックアップを特定してください。",evidence:`B01 09:00 integrity=PASS isolated=YES
B02 10:00 integrity=FAIL isolated=NO
B03 11:00 integrity=UNKNOWN isolated=NO`,tasks:[["復旧候補ID","B01"],["整合性検証結果","PASS"]],hint:"新しさだけで選ばない。",summary:"隔離環境で復元を検証し、診療継続計画に従って復旧する。"}],m="$s";function v(...e){const r=typeof e[e.length-1]=="string"?e.pop():void 0;typeof e[0]!="string"&&e.unshift(r);const[i,n]=e;if(!i||typeof i!="string")throw new TypeError("[nuxt] [useState] key must be a string: "+i);if(n!==void 0&&typeof n!="function")throw new Error("[nuxt] [useState] init must be a function: "+n);const t=m+i,a=u(),s=d(a.payload.state,t);if(s.value===void 0&&n){const o=n();if(y(o))return a.payload.state[t]=o,o;s.value=o}return s}const f=()=>{const e=v("medsecDone",()=>[]);p(()=>{try{const t=JSON.parse(localStorage.getItem("medsecDone")||"[]");Array.isArray(t)&&(e.value=t)}catch{}});const r=t=>{if(!e.value.includes(t)){e.value=[...e.value,t];try{localStorage.setItem("medsecDone",JSON.stringify(e.value))}catch{}}},i=l(()=>c.reduce((t,a,s)=>t+(e.value.includes(s)?a.xp:0),0)),n=l(()=>e.value.length>=4?"Analyst":"Recruit");return{done:e,complete:r,totalXp:i,rank:n,total:c.length}};export{c,f as u};
