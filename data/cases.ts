export type Case = {
  title: string
  subtitle: string
  level: 'Easy' | 'Medium' | 'Hard'
  xp: number
  glyph: string
  scenario: string
  evidence: string
  tasks: [label: string, answer: string][]
  hint: string
  summary: string
}

export const cases: Case[] = [
  { title: 'Silent Patient', subtitle: '電子カルテ不正閲覧', level: 'Easy', xp: 100, glyph: '▤', scenario: '深夜の大量閲覧について、アクセス・勤務・緊急対応の記録を照合してください。', evidence: 'access.csv\ntime,user,action,records\n09:12,STAFF001,READ,1\n02:14,STAFF003,READ,128\n02:16,STAFF003,READ,32\n15:02,STAFF004,UPDATE,1\n\nshift.csv\nuser,shift\nSTAFF001,DAY\nSTAFF003,DAY\nSTAFF004,NIGHT\n\nemergency.log\ntime,user,case\n02:00,STAFF004,OPEN,E-17\n02:20,STAFF004,CLOSE,E-17', tasks: [['不審な職員ID', 'STAFF003'], ['合計閲覧件数', '160'], ['該当する緊急記録', 'NONE']], hint: 'アクセス時刻と合計件数を確認し、勤務・緊急記録に説明があるか照合。', summary: '担当患者との関係や緊急診療の有無も確認し、不正と断定する前に勤務・監査ログを照合する。' },
  { title: 'Locked Ward', subtitle: 'ランサムウェア被害調査', level: 'Medium', xp: 250, glyph: '▣', scenario: '共有フォルダのイベント・端末警告・バックアップ記録を突き合わせ、影響範囲を特定してください。', evidence: 'events.log\n10:01 WS-02 save files_changed=1\n10:12 WS-07 process=P-42 files_changed=420\n10:13 WS-07 extension=.locked\n10:14 WS-09 process=P-18 files_changed=3\n\nalerts.log\n10:06 WS-07 HIGH simulated_integrity_warning\n10:07 WS-02 LOW routine_notice\n\nbackup.log\n10:01 WS-07 backup=OK\n10:15 WS-07 backup=FAILED', tasks: [['異常なプロセスID', 'P-42'], ['変更後の拡張子', '.locked'], ['警告が記録された端末ID', 'WS-07']], hint: '大量変更だけで判断せず、同じ端末の警告とバックアップ記録も照合。', summary: '疑わしい端末を隔離し、証拠を保全して検証済みバックアップから復旧する。' },
  { title: 'False Record', subtitle: '診療記録の整合性調査', level: 'Medium', xp: 250, glyph: '≠', scenario: '整合性結果と監査履歴を照合し、履歴の裏付けがない異常記録を特定してください。', evidence: 'integrity.csv\nrecord,result,expected\nR101,OK,OK\nR102,FAIL,OK\nR103,FAIL,FAIL\nR104,OK,OK\n\naudit.log\nrecord,event\nR101,EDIT\nR103,REVIEW\nR104,EDIT', tasks: [['整合性異常の記録ID', 'R102'], ['監査履歴の状態', 'NONE'], ['異常判定と期待値の差', 'FAIL!=OK']], hint: 'FAIL の行をすべて見つけ、監査履歴と期待値も比較。', summary: '署名付き監査記録と独立した整合性情報を保護し、正規更新か確認する。' },
  { title: 'Ghost Staff', subtitle: 'アカウント乗っ取り調査', level: 'Hard', xp: 400, glyph: '◎', scenario: '認証・端末台帳・勤務記録を照合し、通常利用と区別できる認証イベントを特定してください。', evidence: 'auth.log\n08:00 U12 device=PC01 SUCCESS\n08:05 U12 device=PC01 LOGOUT\n03:10 U12 device=NEW07 FAIL x20\n03:12 U12 device=NEW07 SUCCESS\n03:13 U15 device=PC08 FAIL x2\n\nassets.csv\ndevice,owner,status\nPC01,U12,MANAGED\nNEW07,UNKNOWN,UNREGISTERED\nPC08,U15,MANAGED\n\nshift.csv\nuser,shift\nU12,DAY\nU15,NIGHT', tasks: [['疑わしいアカウント', 'U12'], ['未登録端末ID', 'NEW07'], ['成功直前の認証失敗回数', '20']], hint: '認証成功の直前の失敗回数と、端末台帳・勤務時間を突き合わせる。', summary: '本人確認、セッション失効、多要素認証を実施し、端末台帳と勤務記録も確認する。' },
  { title: 'Broken Image', subtitle: '医療画像情報の漏えい調査', level: 'Medium', xp: 250, glyph: '▧', scenario: '画像の匿名化・送信先・承認記録を照合し、未承認の外部送信を特定してください。', evidence: 'exports.csv\nimage,anonymized,destination\nIMG01,true,INTERNAL\nIMG02,false,EXTERNAL\nIMG03,true,EXTERNAL\nIMG04,false,INTERNAL\n\napproval.log\nimage,approval\nIMG01,APPROVED\nIMG03,APPROVED\nIMG04,APPROVED', tasks: [['調査対象画像ID', 'IMG02'], ['送信先区分', 'EXTERNAL'], ['承認記録の状態', 'NONE']], hint: '外部送信だけで判断せず、匿名化状態と承認記録も確認。', summary: '画像メタデータの匿名化と送信承認を確認し、未承認の外部送信がないか調査する。' },
  { title: 'Code Blue', subtitle: '診療システム復旧演習', level: 'Hard', xp: 500, glyph: '✚', scenario: '障害開始時刻と復旧要件を読み、検証・隔離済みの直近バックアップを選んでください。', evidence: 'incident.txt\nstart=10:15\nrequirements: before_start, integrity=PASS, isolated=YES\n\nbackups.csv\nid,time,integrity,isolated\nB01,09:00,PASS,YES\nB02,09:40,PASS,YES\nB03,10:00,FAIL,NO\nB04,10:10,UNKNOWN,YES\nB05,10:20,PASS,YES', tasks: [['復旧候補ID', 'B02'], ['整合性検証結果', 'PASS'], ['隔離状態', 'YES']], hint: '障害開始前であることに加え、整合性と隔離状態をすべて確認。', summary: '隔離環境で復元を検証し、診療継続計画に従って復旧する。' }
]
