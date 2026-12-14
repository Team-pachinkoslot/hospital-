# PROJECT MEDICAL — ICS Lab compatible style
BLACKOUT-Public の公開ホーム・演習詳細・カタログの形式を参考に独立実装した医療セキュリティ演習プロトタイプ。Next.js App Router / TypeScript / React。外部の医療設備、Docker、実OSコマンド、Supabase は使用しません。

## 起動（Windows / VS Code）
Node.js 22 LTS 推奨。ZIPを展開し、package.json のあるフォルダを開く。

```powershell
npm install
npm run dev
```
http://localhost:3001/ を開く。3001が使用中なら既存のサーバーを Ctrl+C で停止するか、package.json のポートを変更。

## Vercel へのデプロイ
ローカルと同じ Next.js 構成のまま Vercel で動きます（追加設定不要）。
1. この project-medical フォルダを GitHub リポジトリに push する（node_modules と .next は .gitignore 済み）。
2. Vercel で「Add New → Project」からリポジトリを選ぶ。リポジトリ直下でなく project-medical フォルダの場合は Root Directory に `project-medical` を指定。
3. Framework Preset は Next.js（自動検出）。Build Command / Output はデフォルトのまま Deploy。
以後は push するたびに自動で再デプロイされ、ローカルの変更が反映される。
フォントは next/font の Noto Sans JP をビルド時に同梱するため、Windows / Mac / スマホでも同じ見た目になる。
デプロイ前の確認は `npm run build` → `npm run start` で本番と同じ状態をローカルで確認できる。

## 既存BLACKOUTへの追加（手動）
既存リポジトリのルートに以下をコピーする。既存 app/layout.tsx、app/page.tsx、globals.css、package.json は上書きしない。
- apps/project-medical/medical.tsx と medical.css
- fixtures/medical/cases.ts
- app/medical/page.tsx
- app/api/medical/check/route.ts
既存のナビや演習詳細から /medical へリンクを追加する。既存カタログへ LAB 04 を正式に追加するには lib/labs/types.ts の ID/slug 型、lib/labs/catalog.ts、LabIcon の分岐、詳細ページの開始リンクを現行コードに合わせて拡張する。こちらではリポジトリの全コードを取得できず、統合テストは未実施。単体版の catalog.tsx は既存側の CSS に依存するのでコピー不要。

## 実装範囲
6ステージ（RED: 資産/権限/バックアップ監査、BLUE: カルテ閲覧/ログ分析/復旧候補選択）。模擬ターミナル、証拠ファイルの取得、API回答判定、ヒント・解説、ブラウザローカル進捗。実際の侵入や復旧操作は実装していない。固定の学習問題であり、公開サービス向けの認証・不正採点防止機構はない。ローカルでの学習用。

参考: https://github.com/Team-pachinkoslot/BLACKOUT-Public
