
const base = import.meta.env.BASE_URL

export const projects = [
  {
    slug: 'project-ai-infra',
    title: 'AI 活用とインフラ基盤',
    thumbnail: `${base}images/works/project-ai-infra/ai-infra-cover.svg`,
    description: '公開しているものは、すべて 1 台の VPS の上で動かしています。その構築・運用から、サイトやアプリの実装まで、全工程で AI と一緒に進めています。作品というより、作り続けるための土台と進め方です。',
    detail: `AI 活用とインフラ基盤 — 作り続けるための土台

公開しているサービスは、すべて 1 台の VPS に同居させています。入口を 1 つにまとめ、その後ろに同じ形でサービスを並べる構成です。増やすときにやることは設定を 1 枚足すことだけで、壊れたときに見る場所も毎回同じになります。数を持つために効いたのは、速さよりも「同じ形にそろえること」でした。

開発は、ほぼ全工程で AI エージェントと進めています。実装は任せ、自分は「何を作りたいか」を決めて、返ってきたものを受け取るかどうかを判断する役割です。

そのうえで実感しているのは、コードを書く速度がもう制約ではないということです。代わりに効くのは、曖昧な望みを実装できる粒度まで降ろすことと、出てきたものを見て「これは違う」と言えることでした。仕様を全部決めてから始めるのではなく、決まった 1 つを渡して、返ってきたものに反応しながら形にしていきます。

そのため、渡すものと渡さないものを分けています。決めた形どおりに作ること・検証を書いて通すことは渡し、何を作るか、何を作らないか、人の目に触れる文章、正しいかどうかの最終判断は自分で持ちます。「それは要らない」は、こちらが言わない限り誰も言わないためです。

学習サイト群には、共通のアカウント基盤（メール確認・JWT）と、体験版は無料・残りはチケット制にするアクセス制御、教材の暗号化配信を共通部品として持たせています。課金（Stripe）の仕組みまで実装済みですが、本番での有効化は意図的に見送っています。

構成: Ubuntu VPS / Docker Compose / リバースプロキシ / 共有データベース / Prometheus・Grafana による監視 / 定期バックアップ / GitHub Actions。開発は AI エージェント（Claude Code・Codex）との分担で進めています。`,
    tech: ['Docker Compose', 'Traefik', 'nginx', 'Cloudflare', 'Ubuntu VPS', 'PostgreSQL', 'Redis', 'Prometheus', 'Grafana', 'GitHub Actions', 'Stripe', 'Claude Code', 'Codex'],
    productUrl: null,
    githubUrl: null,
    sections: [],
  },
  {
    slug: 'project-configlab',
    title: 'ConfigLab',
    thumbnail: `${base}images/works/coming-soon.png`,
    description: 'Dockerfile や Kubernetes の YAML、IAM の JSON を読み、直す行を見つけて自分の条件に合わせる設定レビューの教材。コマンドではなく設定そのものを学びます。TypeScript 製・公開前。',
    detail: `ConfigLab — 設定を読んで直す学習サイト（公開前・開発中）

コマンドを覚える教材は作ってきたので、次は「渡された設定ファイルを読んで、危ない点・無駄な点に気づく力」を鍛えるものを作っています。

設計の中心は、画面の状態ではなく文書そのものを唯一の状態にすることです。判定は「文書 → 解析 → 意味モデル → 事実」の純粋関数だけで行い、Dockerfile は手書きのパーサー、YAML・JSON は tree-sitter（WebAssembly）で解析します。形式ごとの処理は 1 フォルダ 1 アダプタに分け、基盤を触らずに新しい形式を足せます。

出題は「満たしたい要件」と「壊してはいけない相手」の組で判定します。選択式の問題は全組み合わせを機械で解いて抜け穴を探し、記述式は変異テストで守っています。実際の Docker / Kubernetes での照合や、当てずっぽうで解けないかの検査、アクセシビリティの自動検査（axe-core）も回しています。

構成: React / TypeScript / Vite / Zustand / CodeMirror / Zod / web-tree-sitter / Vitest / Playwright。`,
    tech: ['React', 'TypeScript', 'Vite', 'Zustand', 'CodeMirror', 'tree-sitter', 'WebAssembly', 'Zod', 'Vitest', 'Playwright'],
    productUrl: null,
    githubUrl: null,
    inProgress: true,
    sections: [],
  },
  {
    slug: 'project-dblab',
    title: 'DBLab',
    thumbnail: `${base}images/works/coming-soon.png`,
    description: 'ブラウザの中で本物の SQLite を動かして、SQL を書いて練習できるサイト。結果の表を比べる問題と、できあがった状態を見る問題があります。無料・ログイン不要で本番公開中。',
    detail: `DBLab — ブラウザで SQL を叩く演習サイト（本番公開中）

RouteLab の「実際にコマンドを打つ」形式を、SQL に置き換えたものです。Cisco の機器は疑似エミュレーターを自作する必要がありましたが、SQL は SQLite を WebAssembly にしたものがそのままブラウザで動くので、本物のデータベースに対して書いて確かめられます。

採点は 2 種類だけにしています。「この結果を出せ」という問題は最後に実行した SELECT の結果の表を比べ、「これを作れ」という問題は、できあがったデータベースの状態を検査します。どう書いたかは見ません。通らなかったときは、並び順が違う、出たのは 0 で求めているのは 2、のように理由を返します。

サーバーもコンテナも要らない静的なサイトで、開けばすぐ動きます。無料・ログイン不要で公開していて、作り方は Zenn の記事にもまとめました。

構成: TypeScript / Vite / sql.js（SQLite）。静的ファイルとして配信。`,
    tech: ['TypeScript', 'Vite', 'sql.js', 'SQLite', 'WebAssembly'],
    productUrl: 'https://database-lab.sorapenguin.dev',
    githubUrl: null,
    sections: [],
  },
  {
    slug: 'project-lodestar',
    title: 'Lodestar',
    thumbnail: `${base}images/works/project-lodestar/lodestar-01-home.png`,
    description: '星から星へ進み、鉱石を集めて仲間を育てる放置探索ゲーム。1 日に数分、短く遊ぶ前提で作った新作です。Kotlin / Compose 製・クローズドテストの準備中。',
    detail: `Lodestar — 放置探索ゲーム（Android・クローズドテスト準備中）

IdleMine で作った放置ゲームの設計を、一から作り直した新作です。1 日に 1〜2 回、数分だけ開く遊び方を前提に、星から星へ進み、鉱石を集め、仲間を育てます。コードは作り直し、IdleMine から流用したのは設計の考え方だけです。

仲間は全員ドット絵で、疲れや機嫌、好感度があり、宿舎に家具を置けます。施設や道具、交易所、依頼、図鑑もあります。最後の星に着いたあとも探索や図鑑集めは続けられます。広告と課金は入れていません。

ルールの部分と画面を分け、進み具合を機械的に確かめるシミュレーターも用意して、何日目にどこまで進めるかを調整しています。現在は Google Play のクローズドテストに向けた準備を進めている段階で、まだ公開はしていません。

構成: Kotlin / Jetpack Compose。ルール・画面・シミュレーターを別モジュールに分割。`,
    tech: ['Kotlin', 'Jetpack Compose'],
    productUrl: null,
    githubUrl: null,
    inProgress: true,
    sections: [
      {
        images: [
          `${base}images/works/project-lodestar/lodestar-01-home.png`,
          `${base}images/works/project-lodestar/lodestar-02-exploring.png`,
          `${base}images/works/project-lodestar/lodestar-03-companions.png`,
          `${base}images/works/project-lodestar/lodestar-04-dorm.png`,
        ],
        caption: '星の上で鉱石を集める探索の画面と、仲間の一覧、宿舎の画面です。仲間は全員ドット絵で、疲れや機嫌によって様子が変わります。',
      },
    ],
  },
  {
    slug: 'project-chemlab',
    title: 'ChemLab',
    thumbnail: `${base}images/works/project-chemlab/chemlab-mobile-atom.png`,
    description: '化学を、読むのではなく操作して確かめる学習サイト。電子を殻に置く、試薬を垂らす、条件を変える。動かした結果がその場で絵になって返ってきます。四択の問題集にしない、図を主役にする、判定ボタンを押させない、という設計原則を決めて作っています。公開前の開発中です。',
    detail: `ChemLab — 操作して確かめる化学

化学は暗記科目にされがちですが、実際には条件を変えると結果が変わる分野です。四択で覚えるより、自分で動かして確かめたほうが早いはずだと思って作りました。

たとえば原子の電子配置は、殻をタップして電子を置いていきます。定員の考え方どおりに置けているかがその場で見えるので、「なぜ M 殻に空きがあるのに次は N 殻なのか」といった引っかかりに、手を動かしながらぶつかれます。

滴定のラボでは、ビュレットから少しずつ落として色の変化を見ます。pH は測れません。落とした量と色だけが手がかりで、そこから濃度を求めます。実験の手つきをそのまま演習にしています。

分野ごとに専用の仕組みを用意していて、組み立てる・見て確かめる・条件を変える・実験する、と関わり方が変わります。同じ画面の使い回しにならないようにしているところが、作っていて一番時間のかかるところです。

作る前に設計原則を文章にしています。四択問題集にしない、状態そのものが回答になる、図が主役で文章は補助にする、「判定」ボタンを押させず操作した時点で結果が見える、といったものです。新しいラボを足すときは、この原則に照らして通るかを確かめてから作っています。まだ公開はしておらず、手元で磨いている段階です。`,
    tech: ['TypeScript', 'React', 'Vite'],
    productUrl: null,
    githubUrl: null,
    inProgress: true,
    sections: [
      {
        images: [`${base}images/works/project-chemlab/chemlab-mobile-atom.png`],
        caption: '電子を置く場所を選んでカリウム原子を完成させるラボ。殻の輪をタップして電子を置き、置いた電子はタップで戻せます。スマートフォンでもそのまま操作できます。',
      },
    ],
  },
  {
    slug: 'project-wlclab',
    title: 'WlcLab',
    thumbnail: `${base}images/works/project-wlclab/project-wlclab-thumb.png`,
    description: '無線 LAN コントローラ（Catalyst 9800）の管理画面を模した操作ドリル。CLI だけでなく、実機と同じ順序で GUI を操作しないと設定が入らないところまで再現しています。試作版を本番公開中。',
    detail: `WlcLab — 無線 LAN コントローラの操作ドリル（試作版・本番公開中）

無線の設定は、実務でも試験でも管理画面から行うことがほとんどです。ところが練習する手段がありません。そこで Catalyst 9800 の管理画面を模したエミュレーターを作り、ダイアログを開き、タブを切り替え、適用するところまで実機と同じ順序で操作する形にしました。

採点は、模範解答を流したときの状態との差分で行います。「壊してはいけないこと」を条件として書き並べるのは難しいためです。CCNA・WLCOR・WLSI のコース別に順序立てて練習でき、操作の手順を読み上げる音声ガイドも付けています。

Catalyst Center 風のコントローラ画面、Catalyst SD-WAN Manager 風の管理画面も試作していて、それぞれ別エンジンとして育てています。`,
    tech: ['React', 'TypeScript', 'Vite', 'TailwindCSS', 'Vitest'],
    productUrl: 'https://wlclab.sorapenguin.dev',
    githubUrl: null,
    sections: [
      {
        images: [
          `${base}images/works/project-wlclab/project-wlclab-1.png`,
          `${base}images/works/project-wlclab/project-wlclab-2.png`,
          `${base}images/works/project-wlclab/project-wlclab-3.png`,
          `${base}images/works/project-wlclab/project-wlclab-4.png`,
        ],
        caption: '無線 LAN コントローラの WebUI（WLANs・RF プロファイル・セキュリティ設定）を、実機と同じ画面構成・同じ操作順序で再現しています。RF プロファイルの調整、AP の管理、TACACS+ によるログイン認証の切り替え、SSID の新規作成まで、CLI だけでなく GUI 操作そのものを練習できます。',
      },
    ],
  },
  {
    slug: 'project-gogolab',
    title: 'GogoLab',
    thumbnail: `${base}images/works/project-gogolab/project-gogolab-thumb.png`,
    description: '情報処理技術者試験の午後問題（記述式・論文式）を、ブラウザで演習できるサイト。複数の試験区分をカバーし、書いた答案は採点用のプロンプトをコピーして手元の AI に評価してもらえます。本番公開中です。',
    detail: `GogoLab — 記述式・論文式の演習サイト（本番公開中）

午後試験は記述式・論文式のため、書いたあとに「これで何点なのか」が分からないまま終わりがちです。そこで、解答したあとに採点用のプロンプトを組み立ててコピーできる形にしました。手元の AI に貼れば、採点基準や評価の観点に沿った講評が返ってきます。

記述式はネットワークスペシャリストを中心に複数の試験区分の問題を、論文式は SA・ST・AU・PM・SM の区分を用意しています。論文式には唯一の正解がないため、参考答案は模範解答ではなく「こう書けばいい」の見本として、自分の経験で書き直す前提で置いています。答案には字数チェックや紋切り型表現の検出といったセルフチェック、120 分の練習タイマーも付けています。AI からの評価を貼り戻して記録しておける機能もあり、自分の答案がどう変わったかをあとから見返せます。`,
    tech: ['React', 'TypeScript', 'Vite'],
    productUrl: 'https://gogolab.sorapenguin.dev/',
    githubUrl: null,
    sections: [
      {
        images: [
          `${base}images/works/project-gogolab/project-gogolab-1.png`,
          `${base}images/works/project-gogolab/project-gogolab-2.png`,
          `${base}images/works/project-gogolab/project-gogolab-3.png`,
          `${base}images/works/project-gogolab/project-gogolab-4.png`,
        ],
        caption: '長文シナリオを読みながら、ログや設定を自分で調べて記述式の設問に答えます。試験区分ごとに調査できるログの種類や設問の形式（選択・短答・記述）が変わり、提出後は模範解答と採点基準を見ながら振り返れます。',
      },
    ],
  },
  {
    slug: 'project-a',
    title: 'TechQuiz',
    thumbnail: `${base}images/works/project-a/project-a-thumb.png`,
    description: 'IT 資格の学習サービス。応用情報・CCNP・LPIC・Java・クラウド資格までを 1 か所で演習できます。Django 製・VPS で本番運用中。',
    detail: `TechQuiz — IT 資格の問題演習サービス（本番運用中）

自分が使いやすい問題集を作りたかったのが出発点です。

複数分野の問題を横断して演習できます。未出題・間違えた問題・連続正解といった状況で出題を絞り込め、選択せずに次へ進む自動再生と読み上げにも対応しています。問題はローカル LLM の下書きを、別工程でレビュー・検証してから反映しています。ポートフォリオ閲覧用のデモと、実利用者向けのサービスを同じ基盤で運用しています。

構成: Python / Django / Gunicorn / PostgreSQL / Redis。Docker + Traefik で VPS に配置し、Prometheus / Grafana で監視。GitHub Actions で CI。`,
    tech: ['Python', 'Django', 'Gunicorn', 'PostgreSQL', 'Redis', 'Docker', 'Traefik', 'VPS', 'GitHub Actions', 'Prometheus', 'Grafana', 'SendGrid'],
    productUrl: 'https://tech-lab.sorapenguin.dev/',
    githubUrl: null,
    sections: [
      {
        images: [
          `${base}images/works/project-a/project-a-1-1.png`,
          `${base}images/works/project-a/project-a-1-2.png`,
          `${base}images/works/project-a/project-a-1-3.png`,
          `${base}images/works/project-a/project-a-1-4.png`,
        ],
        caption: 'トップページでは LPIC・CCNP ENARSI・Java Silver などのカテゴリと各問題数が一覧表示されます。スクロールするとサイトの特徴（正解/不正解フィルター・XPシステム・スタミナ・自動再生モード）やデイリーボーナス（毎日100EXP達成でジェム獲得）の説明があります。問題開始画面では「続きから再開」または新条件で開始でき、即時判定・自動再生のモードを選択できます。絞り込み設定では難易度（易・普通・難）・問題数（1〜20問）・サブカテゴリを組み合わせて指定できます。',
      },
      {
        images: [
          `${base}images/works/project-a/project-a-2-1.png`,
          `${base}images/works/project-a/project-a-2-2.png`,
          `${base}images/works/project-a/project-a-3-1.png`,
          `${base}images/works/project-a/project-a-3-2.png`,
        ],
        caption: '問題画面はモバイルでも 4 択が一画面に収まるレイアウトで、アクションバーに現在のモード（即時判定・音声再生中）が表示されます。🎯ボタンで 2 択ヒントを利用でき、「解答を見る」「次へ」で進行します。解答履歴一覧ではカテゴリ全問のステータス（未出題/ミス/ヒット/コンボ）をカラーバーで確認でき、セッション履歴（日付・正答率）が時系列で表示されます。マイページではレベル・総 XP・ジェム数・ランキング順位・サブスクリプションプランを確認でき、過去 1 年の学習カレンダー（GitHub 風ヒートマップ）とカテゴリ別正答率グラフで習熟状況を可視化しています。',
      },
    ],
  },
  {
    slug: 'project-routelab',
    title: 'RouteLab',
    thumbnail: `${base}images/works/project-routelab/project-routelab-thumb.png`,
    description: 'Cisco 機器の CLI をブラウザで練習できる学習サービス。700 問以上のシナリオに加え、検証・自動化・フィールド型（RLQ）という毛色の違う 4 つのラボがあります。React + TypeScript 製・VPS で本番公開中。',
    detail: `RouteLab — Cisco CLI 演習サービス（本番公開中）

自分がコマンド学習で詰まったのが作ったきっかけです。

ブラウザ上の疑似 CLI で機器を設定し、show コマンドで結果を確認します。当初は設定構築とトラブルシューティングの 2 系統だけでしたが、その後、設定済みの環境から不具合の原因を切り分ける「検証ラボ」、Ansible / Terraform / NETCONF / RESTCONF / Python で組む「自動化ラボ」を追加し、さらに CLI 入力を離れて図とポートを操作して解く「RouteLabQuest」というフィールド型モードも作りました。目的の違う 4 つのラボを、同じ採点の仕組みの上で動かしています。

演習の型も、選択式・入力式・写経・4 択・音声暗記・カードの 6 種類から選べます。手を動かせない時間は音声暗記モードで復習し、コマンド自体を覚え直したいときはシナリオから自動生成した暗記ドリルを使います。

構成: React / TypeScript / Vite / Zustand / TailwindCSS、Express + PostgreSQL（採点・認証）、姉妹サービスとの JWT SSO 連携。VPS 上に Docker + Traefik で配置し HTTPS 公開。`,
    tech: ['React', 'TypeScript', 'Vite', 'Zustand', 'TailwindCSS', 'React Router', 'Express', 'Node.js', 'PostgreSQL', 'JWT', 'Docker', 'Traefik', 'VPS'],
    productUrl: 'https://routelab.sorapenguin.dev',
    githubUrl: null,
    sections: [
      {
        images: [
          `${base}images/works/project-routelab/project-routelab-6.png`,
          `${base}images/works/project-routelab/project-routelab-7.png`,
          `${base}images/works/project-routelab/project-routelab-1.png`,
          `${base}images/works/project-routelab/project-routelab-2.png`,
        ],
        caption: 'タブレット / デスクトップでは3ペイン構成で表示されます。左ペインに MISSION（問題文・ネットワーク構成・必須採点条件）、中央ペインに CLI ターミナル、右ペインにコマンドボタンや演習モードの切り替えが並びます。設定ラボは選択式・入力式・写経・4択・音声暗記・カードの6種類の演習モードを切り替えられ、同じシナリオを違う角度から繰り返し練習できます。スマートフォンでも同じシナリオを操作できます。',
      },
      {
        images: [
          `${base}images/works/project-routelab/project-routelab-4.png`,
          `${base}images/works/project-routelab/project-routelab-5.png`,
          `${base}images/works/project-routelab/project-routelab-3.png`,
          `${base}images/works/project-routelab/project-routelab-8.png`,
        ],
        caption: '設定ラボ以外にも3つのラボがあります。検証ラボは設定済みの環境からACLやSTPなどの不具合を切り分ける練習、自動化ラボはAnsibleのプレイブックなどを組んで機器に反映する練習です。RouteLabQuest（RLQ）は、CLI入力を離れて、マップ上のラックを歩いて回り、現場ごとの不具合を直していくフィールド型のモードです。',
      },
    ],
  },
  {
    slug: 'project-m',
    title: 'Webパズルサービス',
    thumbnail: `${base}images/works/project-m/project-m-thumb.png`,
    description: 'ノノグラム・ヌリカベ・カックロ・ピクセルアートをブラウザで遊べるパズルサイト。問題はすべて自作の生成器で作っています。Ktor 製・VPS で本番運用中。',
    detail: `Web パズルサービス（本番運用中）

論理で解けて、論理で作れるパズルなら量産できると考えたのが出発点です。

4 種類のパズルをブラウザで遊べます。問題は手作りではなく、種類ごとに生成器を書いて自動生成しており、解けることは生成器の側で保証しています。

構成: Kotlin / Ktor / PostgreSQL、生成器は Python。フロントエンドはビルドツールなしの Vanilla HTML + CSS + JS。Docker + Traefik で VPS に配置。`,
    tech: ['Ktor', 'Kotlin', 'Vanilla JS', 'PostgreSQL', 'Python', 'Docker', 'Traefik', "Let's Encrypt"],
    productUrl: 'https://puzzle.sorapenguin.dev',
    githubUrl: null,
    sections: [
      {
        images: [
          `${base}images/works/project-m/project-m-1.png`,
          `${base}images/works/project-m/project-m-3.png`,
          `${base}images/works/project-m/project-m-4.png`,
          `${base}images/works/project-m/project-m-5.png`,
        ],
        caption: 'ピクセルアートは数字のヒントを頼りにマスを色分けして完成させるカラーパズル。ノノグラムは 10×10 グリッドに数字ヒントを塗り・マーク操作で解くロジックパズル（300 問・バックトラックなし一意解保証）。カックロは斜め方向の合計数を手がかりにマスを埋めるクロスワード型ロジックパズルで、接続性保証付き Python アルゴリズムで自動生成。ヌリカベは島と海を分けて盤面を完成させる 300 問を収録しています。',
      },
      {
        images: [
          `${base}images/works/project-m/project-m-2.png`,
        ],
        caption: 'トップページではノノグラム・ヌリカベ・カックロ・ピクセルアートの 4 コンテンツを選択できます。各コンテンツは PostgreSQL に DB 化した問題を Ktor API 経由で配信し、ユーザー進捗管理・段階解放制を実装しています。',
      },
    ],
  },
  {
    slug: 'project-c',
    title: 'StellarRise',
    thumbnail: `${base}images/works/project-c/project-c-1.png`,
    description: '武器を合成して強化し、ステージを進める放置型 RPG。長く遊んできたジャンルなので、遊ぶ側としての感覚を設計に入れています。Google Play で公開済み。Kotlin + Ktor のフルスタック構成。',
    detail: `StellarRise — 放置型 RPG（Android / Ktor API・Google Play 公開済み）

自分が面白いと思うゲームを実装してみたかった、というのが出発点です。放置ゲームは長く遊んでいるジャンルでした。

武器を自動生成・合成して攻撃力を上げ、ステージを進めます。プレステージ（周回）、サポートキャラの育成、クラウドセーブを備えています。毎日触るゲームなので、画面遷移を減らして操作数が増えないようにしています。

構成: Kotlin / MVVM / Clean Architecture / Room / DataStore / WorkManager / Retrofit。サーバーは Ktor / PostgreSQL / JWT、Docker で配置。`,
    tech: ['Kotlin', 'MVVM', 'Clean Architecture', 'StateFlow', 'Coroutines', 'Room', 'DataStore', 'WorkManager', 'Retrofit', 'Navigation Component', 'Ktor', 'PostgreSQL', 'JWT', 'Docker'],
    // TODO: Google Play のストア URL が確認できたらここへ入れる（推測では作らない）
    productUrl: null,
    githubUrl: null,
    sections: [
      {
        images: [
          `${base}images/works/project-c/project-c-8-1.png`,
          `${base}images/works/project-c/project-c-8-2.png`,
          `${base}images/works/project-c/project-c-8-3.png`,
          `${base}images/works/project-c/project-c-8-4.png`,
        ],
        caption: 'ホーム画面ではステージ・コイン・ジェム・ATK 倍率・輝石を確認しながら、チュートリアル目標カードと冒険ログ（1分ごとに自動更新）をチェックできます。武器タブでは★1〜の武器を最大 30 スロットで管理し、手動合成・自動合成（無料 3 回/日）・1分合成（ジェム消費）を操作できます。輝石強化タブでは攻撃力倍率・コイン倍率・オフライン時間延長など転生で積み上がる恒久強化をアップグレードでき、ショップでは星の扉（スキップ券）・星の祝福（ジェム+10）・星の加護（コイン獲得）の報酬広告ボタンが並びます。',
      },
      {
        images: [
          `${base}images/works/project-c/project-c-7-1.png`,
          `${base}images/works/project-c/project-c-7-2.png`,
          `${base}images/works/project-c/project-c-7-3.png`,
          `${base}images/works/project-c/project-c-7-4.png`,
        ],
        caption: 'サポートキャラ画面では N/R/SR/SSR レアリティ 24 体を輝石ガチャで収集でき、所持した全キャラの ATK% が常時加算されます（PixelArt アイコン全 24 体組み込み済み）。モンスター図鑑では撃破した通常モンスター・ボスが順にアンロックされ、総討伐数とともに進行を記録します。統計画面では最高到達ステージ・総討伐数・現在ワールド（W1 星明り界など 10 ワールド構成）・武器スロット使用状況を一覧確認できます。クラウドセーブ（アプリ名 StellarRise 表示）では、パスワードのみで既存データへのログインと新規作成が行えます。',
      },
    ],
  },
  {
    slug: 'project-jet',
    title: 'JET（TraceLab）',
    thumbnail: `${base}images/works/project-jet/project-jet-thumb.png`,
    description: 'コードを読んで「実行するとどうなるか」を答える問題集。Java から始め、JavaScript・Python・TypeScript などへ広げています。知識問題ではなく、実行順序を追う練習に絞っています。React + TypeScript 製・VPS で本番運用中。',
    detail: `JET（TraceLab）— コード実行トレース問題集（本番運用中）

Java の学習で、知識よりも先にコードを追う速度で詰まったのが作ったきっかけです。

「このコードが動くとどうなるか」だけを問う問題集です。Silver / Gold の頻出テーマを、実行結果を答える形式に置き換えています。期待値は javac の実行結果と機械照合してから登録しています。

最近は Java 以外にも広げ、Kotlin・TypeScript・HTML/CSS レイアウトなどを「規則 1 つ = 教材 1 本」の課程として作っています。教材の根拠になる規則は、1 本ずつ人が確認して承認したものだけを使い、Java は javac の実行結果、CSS は実ブラウザの描画と機械照合してから載せます。ユーザーのコードは実行せず、あらかじめ作った実行過程を表示する設計なので、サーバー側でコードを走らせる危険がありません。

構成: React / TypeScript / Vite（静的配信）。検証は Python・Node・Playwright。Docker + Traefik で VPS に配置。`,
    tech: ['React', 'TypeScript', 'Vite', 'Playwright', 'Python', 'Docker', 'Traefik', 'VPS'],
    productUrl: 'https://jet.sorapenguin.dev',
    githubUrl: null,
    sections: [
      {
        images: [
          `${base}images/works/project-jet/project-jet-1.png`,
          `${base}images/works/project-jet/project-jet-2.png`,
        ],
        caption: 'コードトレース解答画面。Java コードと行ハイライトによるステップ解説が上部に表示され、下部の 4 択から実行結果を選択します。問題一覧では Silver / Gold のタブで分類し、タグ・ステップ数・問題番号を確認しながら学習できます。Java SE 17 頻出テーマ（継承・ポリモーフィズム・ラムダ・Stream など）をコードを読む形式で練習できます。',
      },
    ],
  },
  {
    slug: 'project-e',
    title: 'Elementa',
    thumbnail: `${base}images/works/project-e/project-e-3-2.png`,
    description: '4 元素から素材を発見・合成していく放置系の錬金術ゲーム（旧称 AlchemyGame）。最終素材を合成するごとに世界のテーマが変わります。Google Play でクローズドテスト中。Kotlin 製。',
    detail: `Elementa — 放置系錬金ゲーム（Android / Ktor API・クローズドテスト中）

錬成と放置を組み合わせたら面白くなるか試したかった作品です。

素材を合成して発見を広げ、最終素材の合成で世界が切り替わります。錬金術から料理・生物進化・宇宙・文明史へとテーマが変わり、それぞれの進行を独立して管理します。欲しい素材から材料をさかのぼる一括合成と、期限付きの引継ぎコードを備えています。

公開名は Elementa で、現在は Google Play のクローズドテストで遊んでもらいながら調整しています。ワールド 1 は無料で、残りのワールドは買い切りで解放する形です。広告はオフライン報酬の 2 倍受け取りなど任意のものと、発見の区切りでのごく限られた表示にとどめ、遊び始めてしばらくは出さないようにしています。

構成: Kotlin / MVVM / Clean Architecture / DataStore / WorkManager / Retrofit / Google Play Billing / AdMob。サーバーは Ktor / PostgreSQL / JWT。`,
    tech: ['Kotlin', 'MVVM', 'Clean Architecture', 'UseCase', 'StateFlow', 'Coroutines', 'DataStore', 'EncryptedSharedPreferences', 'WorkManager', 'Retrofit', 'Navigation Component', 'Google Play Billing', 'AdMob', 'Ktor', 'PostgreSQL', 'JWT', 'Docker'],
    // TODO: Google Play の公開後 URL が確認できたらここへ入れる（クローズドテスト中のため未設定）
    productUrl: null,
    inProgress: true,
    githubUrl: null,
    sections: [
      {
        images: [
          `${base}images/works/project-e/project-e-3-1.png`,
          `${base}images/works/project-e/project-e-3-3.png`,
          `${base}images/works/project-e/project-e-3-2.png`,
          `${base}images/works/project-e/project-e-3-4.png`,
        ],
        caption: 'ラボでは火・水・土・風から 2 素材を選んで調合し、素材を次々と発見していきます。各素材にはワールド固有のピクセルアートアイコンが割り当てられており、調合パネルで結果プレビューを確認してから錬成できます。オフライン中も採集が続き、起動時には行動ログとともに放置収入をまとめて受け取れます。錬成書（図鑑）では T1〜T7 のティア別に発見進捗（T1:6/6・T2:14/14・T3:15/15 など）を確認でき、素材を選ぶと必要な基礎素材からさかのぼる「ツリー錬成」で中間素材ごと一括合成できます。',
      },
      {
        images: [
          `${base}images/works/project-e/project-e-4-4.png`,
          `${base}images/works/project-e/project-e-4-1.png`,
          `${base}images/works/project-e/project-e-4-2.png`,
          `${base}images/works/project-e/project-e-4-3.png`,
        ],
        caption: '工房の実績タブでは錬金士ランク（XP ベース・10 段階）と全 24 種のアチーブメント達成状況（全元素発見 69/75 など）を確認できます。機器タブでは火・水・土・風の採集器を Gold で強化し、Lv.15（MAX）で各素材を最速自動収集します。錬成炉では T3 以上の素材を複数スロット（強化で最大 5）で並列バッチ生産でき、放置中にまとめて製造が進みます。設定画面では 72 時間有効の引継ぎコードを発行して別端末へのデータ移行を安全に行えます。',
      },
    ],
  },
  {
    slug: 'project-l',
    title: 'StellarRise Web',
    thumbnail: `${base}images/works/project-l/project-l-1.png`,
    description: 'Android 版 StellarRise をブラウザで触れるようにしたデモ。インストール不要で、リンクを開けばそのまま遊べます。TypeScript + Vite 製。現在は公開を停止しています。',
    detail: `StellarRise Web — ブラウザ版デモ（公開中）

アプリを入れてもらうのは難しいので、リンクを開けばそのまま触れるものを用意しました。

Android 版のゲームループをブラウザ向けに実装したデモです。インストールも登録も不要で、その場で遊べます。

構成: TypeScript / Vite。Docker コンテナとして VPS に配置し、Traefik で HTTPS 公開。`,
    tech: ['TypeScript', 'Vite', 'Docker', 'Traefik', 'Cloudflare', "Let's Encrypt", 'Ktor'],
    productUrl: 'https://stellarrise-web.sorapenguin.dev',
    githubUrl: null,
    // 2026-09-03 時点で 404。復旧したら offline を外し workGroups の service へ戻す
    offline: true,
    sections: [
      {
        images: [
          `${base}images/works/project-l/project-l-1.png`,
        ],
        caption: 'ブラウザで即プレイできる StellarRise Web デモ。バトル画面ではステージ・ATK・敵 HP・バトルログをリアルタイムで確認できます。デイリーミッション・ブースト・強化など Android 版の主要機能をそのまま体験でき、GitHub・APK ダウンロード・ポートフォリオへのリンクも画面上部に表示しています。',
      },
    ],
  },
  {
    slug: 'project-j',
    title: 'StarForge',
    thumbnail: `${base}images/works/project-j/project-j-2-1.png`,
    description: 'モンスター育成合成・ターン制ローグライク・ノノグラム・塗り絵を 1 本にまとめた Android ゲーム。Google Play で公開済み。Kotlin 製。',
    detail: `StarForge — 複合ジャンル Android ゲーム（Google Play 公開済み）

パズルに育成とローグライクを足したら遊べるものになるか、試した作品です。

ノノグラムで資源を集め、仲間を増やして育て、ダンジョンを潜ります。ダンジョンのマップは自動生成で、視界の描画・経路探索・自動探索を独自に実装しています。進行が最後まで成立するかは、乱数の種を変えたシミュレーションで確認しています。

構成: Kotlin / MVVM / Clean Architecture / DataStore / Retrofit / OkHttp、描画は Canvas。時刻とパズル配信は Ktor API。`,
    tech: ['Kotlin', 'MVVM', 'Clean Architecture', 'StateFlow', 'Coroutines', 'DataStore', 'Gson', 'Retrofit', 'OkHttp', 'Navigation Component', 'Canvas', 'JUnit 4', 'Ktor'],
    // TODO: Google Play のストア URL が確認できたらここへ入れる（推測では作らない）
    productUrl: null,
    githubUrl: null,
    sections: [
      {
        images: [
          `${base}images/works/project-j/project-j-1-1.png`,
          `${base}images/works/project-j/project-j-1-2.png`,
          `${base}images/works/project-j/project-j-1-3.png`,
          `${base}images/works/project-j/project-j-1-4.png`,
        ],
        caption: 'ホーム画面ではダンジョン・ノノグラムのスタミナと G・★・EXP を確認しながら各機能へ移動できます。合成工房では 2 体を素材に選んで新キャラを生み出し、同ティア合成（確定昇格）と異ティア合成（ランダム昇格）の 2 パターンで未発見レシピを探します。初めての合成成功では「新発見」ダイアログに PixelArt アイコンとレシピが表示されます。キャラクター詳細では T1〜T7 × 5 タイプのステータス・Mastery 進捗・次の強化条件を確認してサポートパーティに編成できます。',
      },
      {
        images: [
          `${base}images/works/project-j/project-j-2-1.png`,
          `${base}images/works/project-j/project-j-2-2.png`,
          `${base}images/works/project-j/project-j-2-3.png`,
          `${base}images/works/project-j/project-j-2-4.png`,
        ],
        caption: 'ダンジョン探索（F11）は BSP プロシージャル生成マップを独自 Canvas で描画。フォグオブウォー・ミニマップ・スキルボタン・戦闘ログを同一画面に配置し、手動操作と AUTO 探索（A* 経路 3 段優先）を切り替えられます。キャラ育成ではサポートパーティ（最大 3 体）とスキルスロット（最大 4 つ）を管理し、クールダウン・解放フロアを確認しながら編成します。ノノグラム（10×10）はフィル/マーク 2 モード・Undo・ヒント機能付きで、完成行・列のヒントが自動淡色化されます。ショップでは日替わり割引かけら（最大 80% OFF）・ヒントチケット・スタミナ回復を管理できます。',
      },
    ],
  },
  {
    slug: 'project-f',
    title: 'IdleMine',
    thumbnail: `${base}images/works/project-f/project-f-1-2.png`,
    description: '鉱石を掘り、仲間を増やし、探索派遣で効率を上げていく放置ゲーム。Unity / C# 製。',
    detail: `IdleMine — 放置型鉱山採掘ゲーム（Android / Unity）

Unity と C# で 1 本作り切ってみたかったのが出発点です。

採掘は自動で進み、作戦を選ぶと採掘 AI の動き方が変わります。フロアを解放し、ガチャで仲間を増やし、探索派遣とガーデンバフで効率を上げます。敵との戦闘や転生は入れず、のんびり遊べる作りにしています。

構成: Unity 6 LTS / C#。サーバー時刻は API から取得。`,
    tech: ['Unity 6', 'C#', 'IL2CPP', 'Android', 'Ktor', 'JWT'],
    productUrl: 'https://github.com/sorapenguin/games-android/releases/tag/idlemine-v0.1.0',
    githubUrl: null,
    sections: [
      {
        layout: 'landscape',
        images: [
          `${base}images/works/project-f/project-f-1-1.png`,
          `${base}images/works/project-f/project-f-1-2.png`,
          `${base}images/works/project-f/project-f-2-1.png`,
          `${base}images/works/project-f/project-f-2-2.png`,
        ],
        caption: 'Home 画面では Mining Team（最大 4 スロット）と NEXT GOAL バー（Mine Stone 228/300 など）を確認できます。Mine 画面では 20×12 の採掘グリッドで Stone・Iron などの鉱石が自動スポーンし、採掘 AI が自動採掘します。HUD には鉱石在庫（Stone 865 / Iron 12）と採掘レート（6.7/min）がリアルタイム表示されます。Upgrade モーダルでは Mining Speed / Carry Capacity / Stamina / Weapon Attack の 4 カテゴリをゴールドで段階強化できます。Gacha / Characters 画面では召喚済みキャラクター（Ouka S / Ryu B / Tetsu B / Kou C など）のレアリティ・役割・ステータスを一覧確認でき、天井保証カウンター（S 保証 89 rolls）も表示されます。',
      },
    ],
  },
  {
    slug: 'project-b',
    title: 'ECサイト',
    thumbnail: `${base}images/works/project-b/project-b-1-3.png`,
    description: 'Spring Boot から Ktor へ移植したバックエンド学習用の EC サイト。運用ののち停止・アーカイブしました。',
    detail: `EC サイト — バックエンド移植の練習作（停止・アーカイブ済み）

業務システムの定番構成を一度、端から端まで作ってみたかった作品です。

商品・カート・注文・在庫・クーポン・売上ダッシュボード・二段階認証まで実装しました。その後 Spring Boot から Ktor へ移植し、しばらく運用したのち、アクセス状況を見て停止・アーカイブしました。

構成: Kotlin / Ktor / FreeMarker / PostgreSQL / Docker。`,
    tech: ['PHP', 'Kotlin', 'Ktor', 'Java', 'Spring Boot', 'PostgreSQL', 'Docker', 'Nginx', 'JWT', 'JavaScript', 'Chart.js'],
    productUrl: null,
    githubUrl: null,
    sections: [
      {
        images: [
          `${base}images/works/project-b/project-b-1-1.png`,
          `${base}images/works/project-b/project-b-1-2.png`,
          `${base}images/works/project-b/project-b-1-3.png`,
          `${base}images/works/project-b/project-b-1-4.png`,
        ],
        caption: 'ポートフォリオ閲覧用のワンクリックデモログイン（管理者・一般ユーザー）を備えたログイン画面と、入力バリデーション付きの会員登録画面。商品一覧ではキーワード検索・価格帯フィルター・在庫ありのみ絞り込み・カテゴリタブ切り替えに対応し、各商品カードのハートボタンからお気に入り登録が可能です。商品詳細では画像・価格・在庫状態・説明を確認しながらお気に入りに追加できます。',
      },
      {
        images: [
          `${base}images/works/project-b/project-b-2-1.png`,
          `${base}images/works/project-b/project-b-2-2.png`,
          `${base}images/works/project-b/project-b-2-3.png`,
          `${base}images/works/project-b/project-b-2-4.png`,
        ],
        caption: 'カートページでは商品の数量変更とクーポンコードの適用が可能で、合計金額を確認しながら購入手続きを進められます。購入完了画面では注文番号・注文日時・合計金額と注文内容の詳細が表示されます。注文履歴ではステータス（未処理・完了）とともに過去の全注文を一覧確認でき、お気に入りページではハート登録した商品をまとめて閲覧できます。',
      },
      {
        images: [
          `${base}images/works/project-b/project-b-3-1.png`,
          `${base}images/works/project-b/project-b-3-2.png`,
          `${base}images/works/project-b/project-b-3-3.png`,
          `${base}images/works/project-b/project-b-3-4.png`,
        ],
        caption: '管理者ログイン後は6桁コードによる二段階認証が必要で、ポートフォリオ閲覧用に認証コードは自動入力済みです。ダッシュボードでは月間売上・注文件数・在庫切れ商品数のサマリーに加え、月別売上グラフと人気商品TOP10のドーナツチャートでビジネス状況を可視化しています。商品管理では商品名の自動生成・カテゴリ管理・画像選択で商品を追加でき、注文管理ではステータスの更新管理が行えます。',
      },
      {
        images: [
          `${base}images/works/project-b/project-b-4-1.png`,
          `${base}images/works/coming-soon.png`,
          `${base}images/works/coming-soon.png`,
          `${base}images/works/coming-soon.png`,
        ],
        caption: 'クーポン管理画面では、クーポンコード・割引率（%）・有効期限を指定して新規クーポンを発行できます。発行したクーポンはカートページでユーザーが適用でき、合計金額から割引が反映されます。',
      },
    ],
  },
  {
    slug: 'project-d',
    title: 'ノノグラム',
    thumbnail: `${base}images/works/project-d/project-d-1-1.png`,
    description: 'Jetpack Compose 製のノノグラムパズル。最初に完成まで持っていけたゲームです。',
    detail: `ノノグラム — Android パズルゲーム

最初に完成させられたゲームです。仕様が単純なものから始めました。

問題は Python 側のソルバーで生成し、アプリは解く側に専念しています。このパズル部分は、後に StarForge へ統合しました。

構成: Kotlin / Jetpack Compose / Clean Architecture。バックエンドは Ktor。`,
    tech: ['Kotlin', 'Jetpack Compose', 'Hilt', 'MVVM', 'Clean Architecture', 'Room', 'DataStore', 'WorkManager', 'Retrofit', 'AdMob', 'Ktor', 'FreeMarker', 'PostgreSQL', 'Docker', 'Python'],
    productUrl: 'https://github.com/sorapenguin/games-android/releases/tag/nonogram-v1.0.0',
    githubUrl: null,
    sections: [
      {
        images: [
          `${base}images/works/project-d/project-d-1-1.png`,
          `${base}images/works/project-d/project-d-1-2.png`,
        ],
        caption: 'ホーム画面ではログイン時にボーナスアイテム（スキップ券など）が付与され、スタミナ残量と次回回復時間がリアルタイムで表示されます。Mini 5×5 / Normal 10×10 / Large 15×15 のカテゴリタブでステージを切り替えられます。',
      },
      {
        images: [
          `${base}images/works/project-d/project-d-2-1.png`,
        ],
        caption: 'プレイ画面では上部に列ヒント・左端に行ヒントの数字が並び、グリッドをタップで「塗り」、×ボタン選択中は「除外マーク」と操作モードを切り替えられます。「ヒント」ボタンで解の一部を開示でき、Large 15×15 の複雑なパズルも論理的一意解が保証されています。',
      },
    ],
  },
  {
    slug: 'project-i',
    title: '本番サービス運用基盤',
    thumbnail: `${base}images/works/project-i/project-i-cover.svg`,
    description: 'VPS 1 台で複数の本番サービスを同居運用している個人インフラ。Docker / Traefik / Prometheus / Grafana 構成。',
    detail: `本番サービス運用基盤

運用作業そのものは好きではないので、手をかけずに回る形にするのが方針です。

学習サービス群とゲームのバックエンドを 1 台の VPS に同居させ、共通の基盤として運用しています。コンテナを作ってルーティング定義を足せば HTTPS まで通る形にしてあり、新しいものを短時間で公開に載せられます。監視と通知、定期バックアップ、復旧手順書まで用意しています。

構成: Ubuntu / Docker / Docker Compose / Traefik / PostgreSQL / Prometheus / Grafana / Cloudflare。問題コンテンツ生成用にローカル LLM のパイプラインを併設。`,
    tech: ['Docker', 'Docker Compose', 'Traefik', 'PostgreSQL', 'Prometheus', 'Grafana', 'Cloudflare', 'Ubuntu', 'Python', 'Ollama', 'LLM', 'GitHub Actions'],
    productUrl: null,
    githubUrl: null,
    sections: [],
  },
  {
    slug: 'project-g',
    title: 'AWS 構成案（Terraform）',
    thumbnail: `${base}images/works/project-g/project-g-cover.svg`,
    description: 'VPS の本番構成を AWS のマネージドサービスで組み直した場合の Terraform 設計案。実環境へは適用していません。',
    detail: `AWS 構成案（Terraform IaC）

⚠️ 実際の AWS 環境へのデプロイは行っていません。VPS 本番構成をもとに、AWS へ移すならどうなるかを設計し、Terraform コードに落とした構成案です。

ALB からプライベートサブネットの ECS Fargate、DB サブネットの RDS へ、という多層構成です。閉じ忘れがそのまま費用になるため、実環境への適用は行わず、設計とコード、移行後のコスト概算までにとどめています。

構成: Terraform / VPC / ALB / ECS Fargate / RDS / ECR / Secrets Manager / CloudWatch / IAM。`,
    tech: ['AWS', 'Terraform', 'VPC', 'ALB', 'ECS Fargate', 'RDS', 'ECR', 'Secrets Manager', 'CloudWatch', 'IAM'],
    productUrl: null,
    githubUrl: null,
    sections: [],
  },
  {
    slug: 'project-h',
    title: 'IslandDev',
    thumbnail: `${base}images/works/coming-soon.png`,
    description: 'Unity で作った無人島開拓ゲームを、Kotlin Multiplatform（KorGE）で作り直した作品。',
    detail: `IslandDev — 無人島開拓ゲーム（Unity → KorGE 移植）

同じゲームを別の技術で作り直すと設計がどう変わるかを見たくて始めました。

砂浜から山頂までのゾーンを開拓し、資源を集め、道具と施設を作って進めます。自動採取・自動戦闘で、手を離しても進みます。後継版は、実装と仕様書の食い違いを解消してから凍結しました。

構成: Unity 6 / C#（初代）、Kotlin / KorGE / KMP（後継版）。`,
    tech: ['Unity 6', 'C#', 'Android', 'Kotlin', 'KorGE', 'KMP'],
    productUrl: null,
    githubUrl: null,
    inProgress: true,
    sections: [],
  },
  {
    slug: 'project-infralab',
    title: 'InfraLab',
    thumbnail: `${base}images/works/project-infralab/project-infralab-thumb.png`,
    description: 'Linux の障害対応を、四択ではなく「調べて・原因を選んで・直して・復旧を確認する」流れで練習する学習アプリ。Linux からクラウド・ネットワーク・セキュリティ・プロジェクト管理まで、多数の資格・技術のトラックに広がっています。C# / .NET 製・VPS で本番運用中。',
    detail: `InfraLab — 障害対応の演習サービス（本番運用中）

単純な四択問題集ではない体験ができないか、と考えたのが出発点です。あわせて C# で 1 本作りたい、という動機もありました。

現象を確認し、コマンドで調べ、原因を選び、対処し、復旧を確認する、という順に判断を積み上げます。正答と採点ルールはサーバー内部に置き、クライアントには選択肢のラベルだけを送ります。

最初は Linux の障害対応が中心でしたが、資格・技術ごとのトラックを増やし続けており、いまは多数のトラックと数千規模の演習になっています。公開前には、内容の検証とレビューを別工程で通しています。

構成: C# / .NET / ASP.NET Core Minimal API / Blazor WebAssembly / EF Core / PostgreSQL。Docker + Traefik で VPS に配置。`,
    tech: ['C#', '.NET 10', 'ASP.NET Core', 'Blazor WebAssembly', 'EF Core 10', 'Npgsql', 'PostgreSQL', 'Docker', 'VPS'],
    productUrl: 'https://runbook-lab.sorapenguin.dev',
    githubUrl: null,
    sections: [],
  },
  {
    slug: 'project-golab',
    title: 'GoLab（PathTraceLab）',
    thumbnail: `${base}images/works/project-golab/project-golab-1.png`,
    description: 'HTTP リクエストが DNS から CDN・ロードバランサー・WAF を経てアプリに届くまでを、経路単位でたどって学ぶサービス。AWS に加えて Azure・GCP の教材にも広げ、設計判断を選んで確かめる形のラボを多数収録しています。Go 製・VPS で本番運用中。',
    detail: `GoLab（PathTraceLab）— 通信経路の学習サービス（本番運用中）

Go で 1 本作ること、そして外部依存を持たないという制約を先に決めて始めた作品です。

設定を選んで仮想的にリクエストを流すと、各段で何が起きて結果がどうなったかが展開されます。ロードバランサーのヘルスチェックやタイムアウトの階層関係など、実務で判断に迷うところを題材にしています。標準ライブラリだけで書き、静的ファイルもバイナリに埋め込んで配布物を 1 個にしています。

当初は通信経路が中心でしたが、いまは AWS の設計判断（構成を選んで、なぜそうなるかを確かめる形）を中心に、Azure・GCP の試験範囲の教材まで増やしています。試験ごとに代表の教材だけ無料で、残りはチケット制です。教材の公開は、内容の確認を通ったものだけに絞っています。

内部には、IAM ポリシーの評価・ファイアウォール規則・VPC の到達性・DNS 解決・TLS 終端・Lambda 呼び出しなど、論点ごとに独立したシミュレーションエンジンがあります。教材（JSON）は起動時にスキーマと参照の整合を検証し、壊れていれば起動を止めます。

構成: Go 標準ライブラリ中心（HCL パーサのみ外部）、embed.FS でシングルバイナリ。Docker + Traefik で VPS に配置。`,
    tech: ['Go', 'net/http', 'embed.FS', 'HCL', 'JSON Schema', 'Docker', 'VPS'],
    productUrl: 'https://path-trace-lab.sorapenguin.dev',
    githubUrl: null,
    sections: [
      {
        images: [
          `${base}images/works/project-golab/project-golab-1.png`,
          `${base}images/works/project-golab/project-golab-2.png`,
        ],
        caption: 'トップページには Guided Labs の一覧が表示され、学習テーマ（Host Routing / Redirect / Timeout / Malformed Response など）を選べます。ラボ詳細画面は 3 ペイン構成で、左に Stage ごとの学習目標・観察ポイント・よくある誤解、中央に構成図（Client → ALB → Application）と設定選択、右に仮想テスト結果を表示します。設定を選んで仮想テストを実行すると、リクエストの流れ（8 ステップ）と各サービスの状態が展開表示され、「なぜその結果になったか」を経路単位で確認できます。',
      },
    ],
  },
  {
    slug: 'project-walllab',
    title: 'WallLab',
    thumbnail: `${base}images/works/project-walllab/project-walllab-thumb.png`,
    description: 'Cisco ASA ファイアウォールの CLI を練習するドリル。RouteLab の Cisco IOS 版に対する ASA 版で、180 本のシナリオを収録しています。React + TypeScript 製・公開準備中。',
    detail: `WallLab — Cisco ASA CLI 演習サービス（開発中）

RouteLab と同じ「実際にコマンドを打つ」形式を、ファイアウォールに広げた作品です。ASA は IOS と別方言で、実機も用意しにくい領域です。

インターフェース設定、ACL と access-group、NAT、object-group、管理アクセスから、フェイルオーバーやマルチコンテキスト、リモートアクセス VPN、QoS まで扱っています。演習モードは選択式・入力式・写経・音声暗記・カードの 5 種類です。

構成: React / TypeScript / Vite / TailwindCSS / Zustand、Express（採点 API）。RouteLab と同様、公開はこれから行う予定です。`,
    tech: ['React', 'TypeScript', 'Vite', 'TailwindCSS', 'Zustand', 'Express', 'Vitest'],
    productUrl: null,
    githubUrl: null,
    inProgress: true,
    sections: [
      {
        images: [
          `${base}images/works/project-walllab/project-walllab-1.png`,
          `${base}images/works/project-walllab/project-walllab-2.png`,
          `${base}images/works/project-walllab/project-walllab-3.png`,
          `${base}images/works/project-walllab/project-walllab-4.png`,
        ],
        caption: 'ACL のロギング設定から AnyConnect（SSL-VPN）の立ち上げまで、Cisco ASA でよく使う設定を CLI で組み立てます。3 ペイン構成で MISSION・CLI ターミナル・コマンドボタンを表示し、スマートフォンでも同じシナリオを操作できます。',
      },
    ],
  },
  {
    slug: 'project-cdlab',
    title: 'CLIDrillLab',
    thumbnail: `${base}images/works/project-cdlab/project-cdlab-thumb.png`,
    description: 'Linux（LPIC）を中心に、Docker・Kubernetes・Ansible も交えたタイピング式の CLI ドリル。一問一答の暗記モードもあります。React + TypeScript 製・本番公開中。',
    detail: `CLIDrillLab — Linux / コンテナの CLI ドリル（本番公開中）

LPIC の上位試験を勉強していて、追加でやれる教材が少なかったのが作ったきっかけです。RouteLab の Cisco 版に対する Linux 版にあたります。

「症状の確認 → 調査 → 対処 → 復旧確認」の順に、数ステップのコマンドを続けて打ちます。LPIC の複数レベルを中心に、Docker・Kubernetes・Ansible・Git・Terraform の典型的な詰まり方も扱っています。演習モードは RouteLab と同じ、選択式・入力式・写経・4 択・音声暗記・カードの 6 種類です。

シナリオとは別に、コマンド・サブコマンド・オプションを一問一答で覚え直せる暗記モード（/memo）もあります。姉妹サービスの Tech-Lab とアカウントを連携していて、体験版の範囲は誰でも、残りはメール確認済みのチケット制です。

判定はコマンドの正規化（別名・オプション順）と完全一致で行い、コマンド辞書と出題範囲の突き合わせ、ヒントに答えが漏れていないかの検査を機械で回しています。教材は AES-GCM で暗号化して配信し、公開前に Playwright の E2E を通してから本番へ出します。

構成: React / TypeScript / Vite / TailwindCSS / Playwright。`,
    tech: ['React', 'TypeScript', 'Vite', 'TailwindCSS', 'Playwright', 'AES-GCM', 'nginx'],
    productUrl: 'https://cli-drill-lab.sorapenguin.dev',
    githubUrl: null,
    sections: [
      {
        images: [
          `${base}images/works/project-cdlab/project-cdlab-1.png`,
          `${base}images/works/project-cdlab/project-cdlab-2.png`,
          `${base}images/works/project-cdlab/project-cdlab-3.png`,
          `${base}images/works/project-cdlab/project-cdlab-4.png`,
        ],
        caption: 'LPIC のコマンド操作を選択式・4 択などのモードで練習できるほか、コマンドだけを繰り返し覚え直せる暗記モード（/memo）も別に用意しています。Docker のようなコンテナ操作も同じ形式で扱っていて、スマートフォンでも操作できます。',
      },
    ],
  },
  {
    slug: 'project-mathlab',
    title: 'MathLab',
    thumbnail: `${base}images/works/project-mathlab/mathlab-solve-problem.png`,
    description: '数学を目で見ながら学べる場所がほしくて作った学習サイト。式をそのまま打ち込んで解き進められて、途中の段階ごとに図が出ます。課程ごとに少数の問題は無料で、残りはメール確認済みのチケット制にしています。',
    detail: `MathLab — 数学を、目で見ながら解く

数学を視覚的に学べる場所を作ってみたかった、というのが出発点です。教科書や問題集は文字と式が並んでいるだけで、頭の中でイメージを組み立てられる人しか楽しめません。図が一緒に動けば、もっと分かるはずだと思っていました。

解き方は、答えを一発で書くのではなく段階に分かれています。段階ごとに図が出て、そこまでに分かっていることだけが描かれます。最初から完成図を見せてしまうと答えを配ることになるので、進むにつれて図も育っていく形にしました。解き終わったあとの図で、自分の出した答えがどういう形なのかを確かめられます。

入力は、数式をそのまま打ち込みます。画面の中に電卓を置いてあるので、記号の打ち方に悩まずに済みます。書き方が教科書どおりでなくても、同じことを言っていれば正解になります。

もうひとつ、「計算はせず、次の一手だけを選ぶ」モードがあります。数値は聞かず、この式に対して最初に立てる方針は何か、次に何をするか、だけを選んでいきます。計算力ではなく解き方そのものを覚えたいときのためのものです。

採点はブラウザの中で完結するので、開けばすぐ動きます。

アクセスは、他の学習サイトと同じ形に揃えています。課程ごとに代表的な数問は誰でも無料で解け、残りはメール確認済みのアカウントでチケットを使って開く仕組みです。無料の範囲で、図の出方や解き方の流れは確かめられます。`,
    tech: ['Python', 'JavaScript', 'SymPy', '静的サイト'],
    productUrl: 'https://mathlab.sorapenguin.dev',
    githubUrl: null,
    sections: [
      {
        images: [
          `${base}images/works/project-mathlab/mathlab-solve-problem.png`,
          `${base}images/works/project-mathlab/mathlab-approach-problem.png`,
          `${base}images/works/project-mathlab/mathlab-top.png`,
        ],
        caption: '式を打ち込んで段階ごとに解き進めます。記号の打ち方に悩まないよう、画面の中に電卓を置いています。「解き方をたどる」では計算をせず、最初に立てる方針と次の一手だけを選んでいきます。選ぶと、なぜその手で進むのか、ほかの手はどこで行き詰まるのかが出ます。',
      },
    ],
  },
  {
    slug: 'project-starterra',
    title: 'StarTerra',
    thumbnail: `${base}images/works/project-starterra/starterra-web-map.png`,
    description: '小さな星の前哨基地を歩き回り、見つけた端末から失われた記録を復元していく探索パズル集。推理・配置・空間の組み替えまで、頭の使い方が毎回変わるようにパズルを選んで 1 つの世界に置いています。Android は Google Play で公開済み、ブラウザでもそのまま遊べます。',
    detail: `StarTerra — 星の前哨基地を歩いて、記録を復元する

置き去りにされた小さな前哨基地を歩き回り、あちこちに残された端末を見つけて、失われた記録を復元していくゲームです。端末を開くとパズルが始まります。

面白さの中心に置いたのは、「頭の使い方が毎回変わること」です。証言の食い違いから記録を書き換えた人を探す。席順の手がかりを組み立てる。天秤の釣り合いから重さを決める。容器を行き来させて水を量り分ける。押したら引けない積荷で搬出路を開ける。折って穴をあけた紙を、頭の中でひらく。同じ考え方の繰り返しにならないように種類を選んで、ひとつの世界の中に並べました。

本編はエリアを進んでいく形で、記録をいくつか復元すると次のエリアへの門が開きます。それとは別に、全種類を難易度別に何問でも遊べる場所と、毎日 1 問だけ配られる場所を用意しています。

作っていていちばん時間を使ったのは、パズルの中身でした。問題は自動生成しているのですが、答えが 1 つに決まることを保証しても、それだけでは面白くなりません。遠回しな手がかりばかりで取っかかりが無い問題や、逆に答えをほとんど配ってしまっている問題が混ざるからです。解けるかどうかとは別に「取っかかりがあるか」「答えが配られていないか」を見る検査を用意して、出題そのものの質を確かめながら作っています。

Kotlin Multiplatform（KorGE）で書いていて、Android・デスクトップ・ブラウザのどれでも動きます。インストールなしで遊べるのはそのためです。

Android 版には、パズルを始めるときに少しずつ消費するスタミナ制と、広告（クリア後の全画面広告・スタミナ回復のリワード広告）、全画面広告を消す買い切り課金を入れています。スタミナの残量はサーバーを正としつつ、端末側では待たせずに即時判定し、通信できないときは残量を決め打ちしない作りにしています。`,
    tech: ['Kotlin', 'Kotlin Multiplatform', 'KorGE', 'JavaScript', 'AdMob', 'Google Play Billing', 'Ktor'],
    productUrl: 'https://starterra.sorapenguin.dev',
    githubUrl: null,
    sections: [
      {
        images: [
          `${base}images/works/project-starterra/starterra-web-map.png`,
          `${base}images/works/project-starterra/starterra-web-road.png`,
          `${base}images/works/project-starterra/starterra-web-cargobay.png`,
        ],
        caption: '基地を歩いて端末を探します。マークが付いているのは復元済みの記録です。「記録の道」では、全種類のパズルを難易度別に何問でも遊べます。「資材の格納」は倉庫番型で、角や壁ぎわに押してしまうと戻せません。',
      },
      {
        images: [
          `${base}images/works/project-starterra/starterra-web-codelock.png`,
          `${base}images/works/project-starterra/starterra-web-floorplan.png`,
          `${base}images/works/project-starterra/starterra-web-akari.png`,
        ],
        caption: '「符丁合わせ」は、他人の失敗記録に付いた ○ と △ の数だけを手がかりに符丁を割り出します。「区画の割り当て」は角と角をタップして床を数字どおりの長方形に切り分けます。「消えた灯り」は、数字の壁と灯りの届く範囲から配置を決めます。',
      },
    ],
  },
  {
    slug: 'project-starsaga',
    title: 'StarSaga',
    thumbnail: `${base}images/works/project-starsaga/project-starsaga-2.png`,
    description: 'ブラウザでもスマホでも遊べるモンスター収集 RPG。ひとつのコードから Android・デスクトップ・ブラウザの 3 つに出せる作りです。現在は Google Play でクローズドテスト中。Kotlin Multiplatform（KorGE）製。',
    detail: `StarSaga — モンスター収集 RPG（Kotlin Multiplatform / KorGE）

自分が面白いと思うゲームを実装してみたかった、というのが出発点です。

星を渡り歩いて仲間を集め、出撃 3 体の役割の組み合わせで決まる「星座」を集めます。第 1 惑星から第 4 惑星まで通してプレイでき、エンディングまで到達します。ひとつのコードから Android・デスクトップ・ブラウザの 3 つに出せる作りで、ブラウザ版はインストールなしで遊べます。Android 版は Google Play のクローズドテストで遊んでもらい、指摘を受けながら直しています。

構成: Kotlin / KorGE / Kotlin Multiplatform（Android / JVM / Kotlin/JS）。ブラウザ版は Docker + nginx で配信する想定です。`,
    tech: ['Kotlin', 'KMP', 'KorGE', 'Kotlin/JS', 'kotlinx.serialization', 'DataStore', 'kotlin.test', 'Docker', 'nginx'],
    // TODO: ブラウザ版を starsaga.sorapenguin.dev へデプロイして応答を確認できたら、そのURLをここに入れる
    productUrl: null,
    githubUrl: null,
    inProgress: true,
    sections: [
      {
        images: [
          `${base}images/works/project-starsaga/project-starsaga-2.png`,
          `${base}images/works/project-starsaga/project-starsaga-5.png`,
          `${base}images/works/project-starsaga/project-starsaga-3.png`,
          `${base}images/works/project-starsaga/project-starsaga-4.png`,
        ],
        caption: '町では回復所やショップに入れて住人と話せます。町と町をつなぐ道路には草むらがあり、歩いていると星の生きものに出会います。何度か会うと仲間になり、出撃 3 体の役割の組み合わせで星座が結ばれます（図鑑で 35 種類を収集）。画面はブラウザ版（Kotlin/JS ビルド）を実際に操作して撮影したものです。',
      },
    ],
  },
]

// =========================
// トップページ用のグルーピングと 1 行紹介
// （詳細ページは従来どおり description / detail / sections を使う）
// =========================

export const taglines = {
  'project-ai-infra': 'AI と分担しながら、作って公開して運用し続けるための土台',
  'project-chemlab': '試薬を垂らし、電子を置き、動かした結果を見て考える化学。公開前',
  'project-configlab': 'Dockerfile・Kubernetes・IAM の設定を読んで直す。設定レビューの教材。公開前',
  'project-dblab': 'ブラウザの中の本物の SQLite で SQL を書いて確かめる。無料・ログイン不要',
  'project-lodestar': '星から星へ進む放置探索ゲーム。クローズドテストの準備中',
  'project-wlclab': '無線 LAN コントローラの管理画面を模した操作ドリル',
  'project-gogolab': '情報処理技術者試験の午後問題を、記述式・論文式のまま演習する。公開中',
  // 本番稼働中の Web サービス
  'project-a': 'IT 資格の問題演習サービス。分野を横断して解ける',
  'project-routelab': 'Cisco CLI をブラウザで叩いて学ぶ演習。設定・障害切り分け・自動化まで扱う',
  'project-infralab': '症状から調べて原因にたどり着くまでを練習する障害対応の演習。多数の資格・技術トラック',
  'project-golab': '経路を 1 ホップずつ追い、構成の判断を選んで確かめる。AWS・Azure・GCP の教材',
  'project-jet': 'コードの実行順序を追う読解問題集。Java・Kotlin・TypeScript・CSS の課程',
  'project-m': '自作の生成器でパズルを量産したパズルサイト',
  'project-l': 'Android RPG のブラウザ体験版。現在は公開を停止中',

  // Android / デスクトップアプリ
  'project-c': '武器を合成して進める放置 RPG。Google Play 公開済み',
  'project-e': '元素を組み合わせて素材を発見していく放置系の錬金術ゲーム。クローズドテスト中',
  'project-j': '育成合成・ローグライク・パズルを 1 本にまとめた Android ゲーム。Google Play 公開済み',
  'project-f': '掘る・仲間を増やす・派遣で回す採掘放置ゲーム。Unity / C#',
  'project-d': 'Jetpack Compose 製のパズル。最初に完成まで持っていけた作品',

  // 運用基盤・開発中
  'project-i': 'VPS 1 台に本番サービスを同居させている個人インフラ',
  'project-starterra': '前哨基地を歩いて端末を探し、種類の違うパズルで記録を復元する。Google Play 公開済み',
  'project-starsaga': '1 つのコードから Android・デスクトップ・ブラウザへ出す収集 RPG。クローズドテスト中',
  'project-walllab': 'Cisco ASA ファイアウォール CLI のドリル。RouteLab の ASA 版',
  'project-cdlab': 'Linux / Docker / Kubernetes / Git / Terraform 横断のタイピング式 CLI ドリル',
  'project-mathlab': '式を打ち込んで段階ごとに解き、そのたびに図が出る数学の問題集。課程ごとに少数無料＋チケット制',
  'project-h': 'Unity 製の無人島開拓ゲームを Kotlin Multiplatform で作り直した',
  'project-g': 'VPS 構成を AWS のマネージドサービスで組み直した Terraform 設計案',
  'project-b': 'Spring Boot から Ktor へ移植した学習用 EC。運用後に停止・アーカイブ',
}

export const workGroups = [
  {
    id: 'featured',
    label: '代表作',
    note: null,
    variant: 'featured',
    slugs: ['project-routelab', 'project-starterra', 'project-ai-infra'],
  },
  {
    id: 'learning',
    label: '学習サイト',
    note: '資格や勉強のために作ってきたものです',
    variant: 'compact',
    slugs: ['project-a', 'project-mathlab', 'project-chemlab', 'project-configlab', 'project-dblab', 'project-infralab', 'project-wlclab', 'project-walllab', 'project-gogolab', 'project-cdlab', 'project-jet', 'project-golab', 'project-m'],
  },
  {
    id: 'app',
    label: 'Android・ゲーム開発',
    note: '設計の考え方を、ジャンルを変えて試している場でもあります',
    variant: 'compact',
    slugs: ['project-e', 'project-c', 'project-j', 'project-f', 'project-d', 'project-h', 'project-starsaga', 'project-lodestar'],
  },
  {
    id: 'other',
    label: 'そのほか',
    note: null,
    variant: 'list',
    slugs: ['project-b'],
  },
]
