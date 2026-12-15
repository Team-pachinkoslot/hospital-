import type {Metadata} from 'next';
import Link from 'next/link';
import {Noto_Sans_JP} from 'next/font/google';
import './globals.css';
const notoSansJP=Noto_Sans_JP({subsets:['latin'],weight:['400','700'],display:'swap',variable:'--font-jp'});
export const metadata:Metadata={title:'ICS Lab | PROJECT MEDICAL',description:'医療情報システム防御シミュレーター'};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="ja" className={notoSansJP.variable}><body><header className="site-header"><div className="header-inner"><Link href="/" className="brand"><span className="brand-mark">✚</span><span><span className="brand-name">ICS Lab</span><small>社会インフラ防御シミュレーター</small></span></Link><nav aria-label="メインメニュー"><Link href="/">ホーム</Link><Link href="/labs">演習一覧</Link><Link href="/dashboard">ダッシュボード</Link><Link href="/guide">演習ガイド</Link></nav><span className="local">● ローカル演習</span></div></header><main>{children}</main><footer><div className="footer-inner"><strong>ICS Lab</strong><span>PROJECT MEDICAL / 架空の教育用模擬環境</span></div></footer></body></html>}
