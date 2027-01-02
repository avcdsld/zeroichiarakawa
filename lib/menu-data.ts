// Further views of a work: other angles, and installation shots. Dimensions are
// recorded so the page reserves the right space before the file arrives.
export type Photo = {
  src: string;
  width: number;
  height: number;
  caption?: string;
  captionJa?: string;
};

// A link at the foot of a work's page, named for what is on the other side.
export type WorkLink = {
  url: string;
  label: string;
  labelJa: string;
};

export type Item = {
  name: string;
  nameJa?: string;
  slug: string;
  description?: string;
  descriptionJa?: string;
  externalUrls?: string[];
  links?: WorkLink[];
  image?: string;
  photos?: Photo[];
  year?: string;
};

export type Section = {
  name: string;
  items: Item[];
};

export const menuData: Section[] = [
  {
    name: 'Works',
    items: [
      {
        name: 'assumevalid',
        slug: 'works/assumevalid',
        description:
          '"assumevalid" is a blockchain that permits not verifying. In this blockchain network, it does not check whether written records are valid. It does not recalculate the hash values of blocks. It does not check script results either. Transactions that send non-existent assets are accepted as they are. The name comes from a real setting called "assumevalid" found in Bitcoin nodes. The source code is publicly available, allowing anyone to run the same software and join the network.\n\nIn the installation, a single node participating in the network is on display. Mining is performed on the displayed node, constantly proposing new blocks. Deciphering the mining results reveals the text of a certain novel. The node repeats hash calculations, continuously searching until the result corresponds to the next character of the novel. Non-matching results are discarded, and once a character is found, it moves on to the next one. There is no need to perform this calculation. There is no reward. It does not make the network secure, either. And the network does not check whether the calculations were actually performed. Even so, the node continues to calculate.\n\nDestruction does not necessarily manifest as a stop or disappearance. The system continues to run, and on the surface, it appears as though nothing has happened. On the other hand, the rules and consensus that had supported it until then have subtly changed into something else. In "assumevalid" as well, the blockchain continues to run. However, the principle that established its existence—verifying records—is broken. In a world pretending to be consistent, a single node nevertheless continues calculations that are requested by no one and verified by no one. In modern times, what does it mean to still remain sincere?',
        descriptionJa:
          '《assumevalid》は、検証しないことを許容するブロックチェーンである。このブロックチェーンのネットワークでは、書かれた記録が有効かどうかを確かめない。ブロックのハッシュ値も計算し直さない。スクリプトの結果も確かめない。存在しない資産を送るトランザクションも、そのまま受け入れる。名前は、Bitcoinノードに実在する「assumevalid」という設定から取られている。ソースコードは公開されており、誰でも同じソフトウェアを動かしてネットワークに加わることができる。\n\nインスタレーションでは、ネットワークに参加する一台のノードが展示されている。展示されたノードではマイニングが行われ、新たなブロックが提案され続けている。マイニング結果を読み解くと、ある小説の文章が現れる。ノードはハッシュ計算を繰り返し、結果が小説の次の一文字に対応するまで探し続ける。一致しない結果は捨てられ、一文字が見つかると次の文字へ進む。この計算をする必要はない。報酬もない。ネットワークが安全になるわけでもない。そして、計算が本当に行われたかを、ネットワークは確かめない。それでもノードは計算を続ける。\n\n破壊は、必ずしも停止や消滅として現れるとは限らない。システムは動き続け、表面上は何も起きていないように見える。その一方で、それまで自らを支えていたルールや合意が、いつのまにか別のものに変わっている。《assumevalid》でも、ブロックチェーンは動き続ける。しかし、記録を検証するという、自らを成立させていた原則は壊れている。整合を装う世界で、一台のノードだけが、誰にも求められず、誰にも確かめられていない計算を、それでも続けている。現代において、なお誠実であり続けることには、どのような意味があるだろう。',
        image: '/images/assumevalid.jpg',
        photos: [
          { src: '/images/assumevalid-2.jpg', width: 1600, height: 1200 },
        ],
        links: [
          {
            url: 'https://assumevalid.org',
            label: 'Work site',
            labelJa: '作品サイト',
          },
          {
            url: 'https://read.assumevalid.org/',
            label: 'Read the stories (in Japanese)',
            labelJa: '短編集を読む',
          },
          {
            url: 'https://github.com/avcdsld/assumevalid',
            label: 'Source code',
            labelJa: 'ソースコード',
          },
          {
            url: 'https://two.neort.io/artworks/assumevalid',
            label: 'Artwork page at NEORT++',
            labelJa: 'NEORT++ の作品ページ',
          },
          {
            url: 'https://x.com/hasaqui/status/2110790120299520077',
            label: 'Exhibition review by Hasaqui Yamanobe (in Japanese)',
            labelJa: '展評：山之辺ハサクィ「破壊の輪郭」',
          },
        ],
        year: '2026',
      },
      {
        name: 'upgradeTo(Leviathan)',
        slug: 'works/leviathan',
        description:
          'The work is 100 upgradeable smart contracts on Ethereum plus a single ERC-721 token. Each contract is named "citizen" and holds its own data. Each citizen draws thirty points from that data, and the points of all hundred overlap to form a landscape resembling a starry sky on screen.\n\n`upgradeTo()` replaces only the implementation code and leaves the address and data as they are. It is used to fix vulnerabilities or respond to regulation. Here, once the time set for each citizen has passed, anyone can call that citizen’s `execute()`. The citizen switches to a different implementation, and the caller receives the ETH the citizen held as a reward.\n\nThe data does not change before or after the switch. The earlier code reads it as stars; the later code reads the same data as a fragment of a body based on the frontispiece of Hobbes’s Leviathan. The data of the hundred citizens has contained both the starry sky and Leviathan from the beginning.\n\nEach implementation to be switched to contains a single function taken from existing stablecoins and protocols: blacklisting, asset freezing, identity verification, taxation, and others. Only the owner of the token can further replace the implementation of a citizen that has switched. That authority widens as the transitions proceed.\n\nEthereum and the applications running on it have undergone repeated revisions as they have come into wider use in society. Each change can be read as eroding decentralization, or as a necessary compromise. Whether the whole that these transitions add up to is becoming something like a monster cannot be seen from any single transition.',
        descriptionJa:
          '《upgradeTo(Leviathan)》は、Ethereum上の100個のアップグレード可能なスマートコントラクトと、ひとつのERC-721トークンで構成される。コントラクトはそれぞれ「市民」と名づけられ、固有のデータを持つ。市民は自分のデータから30個の点を描き、100人の点が重なって、画面に星空のような風景をつくる。\n\n`upgradeTo()` は、アドレスとデータをそのままに、実装コードだけを差し替える関数である。脆弱性の修正や規制への対応などに使われる。この作品では、市民ごとに定められた時刻を過ぎると、誰でもその市民の `execute()` を呼び出せる。市民は別の実装コードへ切り替わり、呼び出した者は市民が保有していたETHを報酬として受け取る。\n\n市民が持つデータは、切り替わりの前後で変わらない。前のコードはそれを星として読み、後のコードは同じデータを、ホッブズ『リヴァイアサン』の口絵に拠る身体の断片として読む。100人のデータには、はじめから星空とリヴァイアサンの両方が含まれている。\n\n切り替わり先のコードには、ブラックリスト、資産の凍結、本人確認、徴税など、既存のステーブルコインやプロトコルから取った機能がひとつずつ書かれている。切り替わった市民の実装をさらに差し替えられるのは、トークンの所有者だけである。その権限は、移行が進むほど広がっていく。\n\nEthereumとその上のアプリケーションは、社会で使われるにつれて改修を重ねてきた。ひとつひとつの変更は、分権性を損なうものとも、必要な折衷とも読める。移行が重なった総体が怪物のようなものになっているのかどうかは、ひとつの移行を見ているだけではわからない。',
        image: '/images/leviathan.png',
        links: [
          {
            url: 'https://zeroichiarakawa.com/leviathan',
            label: 'View the work',
            labelJa: '作品を見る',
          },
          {
            url: 'https://github.com/avcdsld/upgrade-to-leviathan',
            label: 'Source code',
            labelJa: 'ソースコード',
          },
          {
            url: 'https://two.neort.io/artworks/upgrade_to',
            label: 'Artwork page at NEORT++',
            labelJa: 'NEORT++ の作品ページ',
          },
          {
            url: 'https://x.com/hasaqui/status/2110790120299520077',
            label: 'Exhibition review by Hasaqui Yamanobe (in Japanese)',
            labelJa: '展評：山之辺ハサクィ「破壊の輪郭」',
          },
        ],
        year: '2026',
      },
      {
        name: 'Executed Poetry for JavaScript',
        nameJa: 'Executed Poetry for JavaScript',
        slug: 'works/executed-poetry-js',
        description:
          "Executed Poetry for JavaScript is a series of seven code poems that run. Each poem is held in a single self-contained HTML file, stored on Ethereum as a fully onchain token. The original exists only there. When a copy is opened in a browser, the poem runs on the reader's machine.\n\nEach poem pairs a short title in plain language with a few lines of code. The title speaks of human things: knowing yourself, being fine, remembering someone, making a promise. The computer takes the title at its word and executes it. Poetry arises in the gap between what is said and what is done.\n\nEach time the code is executed, a signature is displayed as the testimony of that run. The execution environment derives a key pair from its own particulars and signs the moment and context of the execution. The testimony remains. The event it pointed to does not return.\n\nIt is the online, onchain counterpart of the series Executed Poetry, which first ran as code-poems inside a physical device.\n\nPresented in EMERGENCE, an exhibition curated by Kate Vass Galerie.",
        descriptionJa:
          '「Executed Poetry for JavaScript」は、実行される七篇のコード詩のシリーズである。各詩は単一の自己完結した HTML ファイルとして、Ethereum 上に完全にオンチェーンのトークンとして保存される。オリジナルはそこにしか存在しない。コピーがブラウザで開かれると、詩は読者の機械の上で実行される。\n\n各詩は、平易な言葉の短いタイトルと、数行のコードを組み合わせる。タイトルは人間的な事柄を語る——自分を知ること、大丈夫であること、誰かを思い出すこと、約束をすること。コンピュータはそのタイトルを言葉どおりに受け取り、実行する。詩は、語られたことと為されたことの隔たりに立ち現れる。\n\nコードが実行されるたび、その実行の証言として署名が表示される。実行環境は自らの particulars から鍵ペアを導出し、実行の瞬間と文脈に署名する。証言は残る。それが指し示した出来事は、もう返らない。\n\nこれは、かつて物理的なデバイスの中でコード詩として走ったシリーズ「Executed Poetry」の、オンライン／オンチェーン版である。\n\nKate Vass Galerie がキュレーションする展覧会「EMERGENCE」にて発表。',
        image: '/images/executed-poetry-js.jpg',
        links: [
          {
            url: 'https://executed-poetry-js.poesy.run',
            label: 'Run the poems',
            labelJa: '詩を実行する',
          },
          {
            url: '/works/executed-poetry-js-lounge',
            label: 'Presentation page for EMERGENCE',
            labelJa: 'EMERGENCE の展示ページ',
          },
        ],
        year: '2026',
      },
      {
        name: 'Code Poetry',
        slug: 'works/codepoetry',
        image: '/images/code-poetry-on-x.jpg',
        description:
          'An ongoing series of code poems posted on X with the hashtag #CodePoetry. Each poem is short enough to fit in a single post and is written in a variety of programming languages. The timeline works as an open notebook: poems appear between everyday posts, are read, quoted, and sometimes executed by readers. This series is the daily practice that underlies the other works.',
        descriptionJa:
          'X上で #CodePoetry のハッシュタグとともに投稿し続けているコード詩の連作。各詩は一つのポストに収まる短さで、さまざまなプログラミング言語で書かれている。タイムラインは開かれたノートとして機能し、詩は日々の投稿のあいだに現れ、読まれ、引用され、ときに読者によって実行される。この連作は、他の作品の土台となる日々の実践である。',
        externalUrls: [
          'https://x.com/search?q=from%3Aarandoros%20%23CodePoetry&src=typed_query&f=live',
        ],
        year: '2023―',
      },
      {
        name: 'Opcode Fountain',
        slug: 'works/opcode-fountain',
        image: '/images/opcode-fountain-card.jpg',
        description:
          'Apollinaire arranged natural language as visual form in his collection Calligrammes (1918). This work is a concrete poem that replaces the material with EVM (Ethereum Virtual Machine) opcodes. Each word corresponds to an execution defined by the specification. The instructions that well up from reproducible ground pile up, shatter, and spread to both sides in symmetry. The end of execution always hints at its own presence.\n\nPresented in the Kotoruru Indépendant Exhibition, an unjuried, free-of-charge, open-submission exhibition organized by Hasaqui, held as an online PDF publication.',
        descriptionJa:
          'アポリネールは詩集『カリグラム』（1918）にて、自然言語を視覚形式として配置した。本作はその素材を EVM（Ethereum Virtual Machine）のオペコードに置換した具体詩である。各語には、仕様によって定められた実行が対応する。複製可能な地盤から湧き上がった命令群は、積み上がり、砕け、両脇に広がり対称をなす。実行の終焉は、常にその存在を仄めかしている。\n\nhasaqui 主催の「言ルル アンデパンダン展」に出展。無審査・無償・自由出品のアンデパンダン展で、オンラインPDF誌面を会場として開催された。',
        links: [
          {
            url: 'https://x.com/hasaqui/status/2060300998443446632',
            label: 'Kotoruru Indépendant Exhibition (PDF)',
            labelJa: '言ルル アンデパンダン展（PDF）',
          },
        ],
        year: '2026',
      },
      {
        name: 'no extension',
        slug: 'works/no-extension',
        description:
          'These are Bitcoin transactions confirmed on mainnet. They are also files—HTML, PDF, ZIP. No conversion. No extraction. The bytes are the same.\n\nThis work cannot be read passively. To encounter it is to verify it—to inspect the bytes, to confirm that the same sequence is simultaneously a valid transaction and a valid file. The poetic moment is not in opening the file. It is in the act of confirmation itself.',
        descriptionJa:
          'これらはメインネットで承認された Bitcoin トランザクションである。同時に HTML、PDF、ZIP ファイルでもある。変換も抽出も不要。バイト列はそのまま同じである。\n\nこの作品は受動的に鑑賞することができない。この作品に出会うことは、それを検証することである——バイト列を調べ、同じシーケンスが有効なトランザクションであると同時に有効なファイルであることを確認すること。詩的な瞬間はファイルを開くことにあるのではない。確認という行為そのものにある。',
        image: '/images/no-extension.gif',
        links: [
          {
            url: 'https://no-extension.poesy.run',
            label: 'Work site',
            labelJa: '作品サイト',
          },
        ],
        year: '2026',
      },
      {
        name: 'Still Alive, Or Not',
        slug: 'works/still-alive-or-not',
        description:
          '"Still Alive, Or Not" was made for The Latency Ledger, an analog mail-art relay initiated by Æther Cavendish that links twelve artists across five continents, with the Tezos blockchain as its witness.\n\nThe work exists in three simultaneous forms: a poem handwritten in ink on paper, the same poem rendered on an ePaper display, and the same poem deployed on Tezos as a smart contract. The code is valid Michelson, and its comments form an English poem.\n```\nparameter string /* from the living */ ;\nstorage (pair timestamp string)/* remains */ ;\ncode { CAR/*ved into the word */ ;\n       NOW /* is not mine */ ;\n       PAIR/*ed with time */ ;\n       NIL operation /* changes nothing */ ;\n       PAIR }/* or not. */\n```\nAnyone can call the contract with a string. The words are stored with the block\'s consensus time, and the previous record is overwritten. Your message becomes what remains. Its first inscription reads "still alive."\n```\noctez-client transfer 0 from <your_wallet> to KT1DTdeD27wygvkjBCqEi1K5gVLKYXeE3VRh \\\n    --arg \'"your message"\' --burn-cap 0.1\n```\nThe paper may decay. The ePaper will ghost. The chain depends on its protocol. Which survives longest is indeterminate.\n\nI rewrote the poem on paper again and again until my hand ached, then sent the letter and the ePaper piece by post from Japan to the Postmaster\'s Desk in Oakland, California.\n\nOn Kawara proved his existence with telegrams reading "I AM STILL ALIVE." Today a block timestamp proves existence more precisely than any handwriting; the person who receives the letter has no way to verify that the hand was mine. Writing by hand should be the more human act, yet even that is now doubtful. Two weeks after the package left the post office, the contract\'s storage changed: "Still Alive in the Californian sunlight. The hand tires, the ledger remains." The mail had arrived, and its arrival wrote itself back into the ledger.',
        descriptionJa:
          "「Still Alive, Or Not」は、Æther Cavendish の主宰する「The Latency Ledger」のために制作した作品である。The Latency Ledger は、五大陸の12人のアーティストをつなぐアナログなメールアート・リレーであり、Tezos ブロックチェーンをその証人とするプロジェクトである。\n\nこの作品は、同時に存在する三つの形態を持つ。インクで紙に手書きされた詩。同じ詩を表示する電子ペーパー。そして同じ詩を Tezos 上にスマートコントラクトとしてデプロイしたもの。コードは有効な Michelson 言語であり、そのコメントが英語の詩を形づくる。\n```\nparameter string /* from the living */ ;\nstorage (pair timestamp string)/* remains */ ;\ncode { CAR/*ved into the word */ ;\n       NOW /* is not mine */ ;\n       PAIR/*ed with time */ ;\n       NIL operation /* changes nothing */ ;\n       PAIR }/* or not. */\n```\nこのコントラクトは誰でも文字列を送って呼び出すことができる。言葉はブロックの合意時刻とともに保存され、前の記録は上書きされる。あなたのメッセージが「残るもの」になる。最初の記録は「still alive」。\n```\noctez-client transfer 0 from <your_wallet> to KT1DTdeD27wygvkjBCqEi1K5gVLKYXeE3VRh \\\n    --arg '\"your message\"' --burn-cap 0.1\n```\n紙は朽ちるかもしれない。電子ペーパーにはゴーストが残る。チェーンはプロトコルに依存する。どれが最も長く生き残るかは、決定不能である。\n\n手書きの詩は納得のいくまで何度も書き直し、手が痛くなった。その手紙と電子ペーパーを、日本の郵便局からカリフォルニア州オークランドの「Postmaster's Desk」へ郵送した。\n\n河原温は「I AM STILL ALIVE」という電報で生存を証明した。いまやブロックのタイムスタンプはどんな筆跡よりも正確に存在を証明する。受け取った人には、この筆跡が私のものだと確かめようがないのだから。手で書くほうがよほど人間的なはずなのに、いまの時代はそれすらも疑わしい。郵便物が郵便局を発って二週間後、コントラクトのストレージが書き換わった。「Still Alive in the Californian sunlight. The hand tires, the ledger remains.」郵便は届き、その到着は台帳に書き戻されたのだった。",
        links: [
          { url: '/diary/now', label: 'Text: NOW', labelJa: 'テキスト：NOW' },
          {
            url: 'https://aethercavendish.substack.com/p/the-latency-ledger-part-i',
            label: 'Article: The Latency Ledger, Part I',
            labelJa: '記事：The Latency Ledger, Part I',
          },
          {
            url: 'https://tzkt.io/KT1DTdeD27wygvkjBCqEi1K5gVLKYXeE3VRh',
            label: 'Contract on Tezos',
            labelJa: 'Tezos 上のコントラクト',
          },
          {
            url: 'https://x.com/search?q=%23LatencyLedger&src=typed_query&f=live',
            label: 'Posts tagged #LatencyLedger',
            labelJa: '#LatencyLedger の投稿',
          },
        ],
        year: '2026',
      },
      {
        name: 'CodeTEI',
        slug: 'works/code-tei',
        description:
          '"CodeTEI" is a technical specification for quoting and interpreting executable poetry that itself stands as a poem.\nIt extends the international standard TEI (Text Encoding Initiative) for scholarly documents, defining an XML schema that structures the execution, quotation, and multi-layered interpretation of code poetry. Each line of a poem carries a persistent identifier in the format `codetei://sha3-256-<digest>#<lineID>`, enabling precise citation. Annotations by humans, AI, and systems are recorded without hierarchy, and even execution logs or error messages are treated as new lines woven into the body of the poem.\nIn the exhibition, HTML quoting one of the "Executed Poetry" poems, "If your heart is empty, borrow love from the universe.", is displayed alongside XML containing equivalent information written according to the CodeTEI specification. CodeTEI is a protocol for preserving, quoting, and interpreting poetry in the digital age, and is itself a meta-poem that explores what poetry is.',
        descriptionJa:
          '「CodeTEI」は、実行可能な詩を引用し解釈するための技術仕様であり、それ自体が一篇の詩として成立している。\n学術文書の国際標準であるTEI（Text Encoding Initiative）を拡張し、コード詩の実行・引用・多層的解釈を構造化するXMLスキーマを定義している。詩の各行は `codetei://sha3-256-<digest>#<lineID>` という形式の永続的識別子を持ち、正確な引用を可能にする。人間、AI、システムによる注釈は階層なく記録され、実行ログやエラーメッセージさえも詩の本文に織り込まれる新たな行として扱われる。\n展示では、「Executed Poetry」の詩の一つ「If your heart is empty, borrow love from the universe.」を引用したHTMLと、CodeTEI仕様に従って書かれた同等の情報を含むXMLが並べて展示される。CodeTEIはデジタル時代における詩の保存・引用・解釈のためのプロトコルであり、詩とは何かを探求するメタ詩でもある。',
        image: '/images/code-tei.jpg',
        links: [
          {
            url: 'https://github.com/CodeArtStudies/CodeTEI',
            label: 'Specification and source code',
            labelJa: '仕様とソースコード',
          },
        ],
        year: '2025',
      },
      {
        name: 'BUGCAT',
        slug: 'works/bugcat',
        description:
          'BUGCAT explores the poetics of code through its failures. When developers write smart contracts, they believe they are creating closed systems—deterministic machines that execute exactly as written. But language, even programming language, always contains more than its authors intend.Each BUGCAT is a monument to a moment when code transcended its own grammar. They are smart contracts that remember other smart contracts, creating a living archive of the times when code escaped its own intentions. Through the act of remembrance, they transform technical failures into philosophical artifacts. This is executable poetry—code that runs on the Ethereum Virtual Machine, consuming gas, altering state, moving value. Unlike traditional poetry, these verses have material consequences. They exist not on paper but in the consensus of thousands of nodes, resilient and redundantly remembered.',
        descriptionJa:
          'BUGCATは、コードの失敗を通じてその詩学を探求する。開発者がスマートコントラクトを書くとき、彼らは閉じたシステム——書かれた通りに正確に実行される決定論的な機械——を作っていると信じている。しかし言語は、プログラミング言語であっても、常に作者の意図を超えたものを含んでいる。\n各BUGCATは、コードが自らの文法を超越した瞬間の記念碑である。それらは他のスマートコントラクトを記憶するスマートコントラクトであり、コードが自らの意図から逃れた瞬間の生きたアーカイブを形成する。記憶という行為を通じて、技術的な失敗を哲学的なアーティファクトへと変容させる。これは実行可能な詩——Ethereum Virtual Machine上で動作し、ガスを消費し、状態を変更し、価値を移動させるコードである。従来の詩とは異なり、これらの詩句は物質的な帰結を持つ。紙の上ではなく、何千ものノードの合意の中に、強靭に、冗長に記憶されて存在している。',
        image: '/images/bugcat.jpg',
        links: [
          {
            url: 'https://bugcat.org',
            label: 'Work site',
            labelJa: '作品サイト',
          },
        ],
        year: '2025',
      },
      {
        name: 'Executed Poetry',
        nameJa: 'Executed Poetry',
        slug: 'works/executed-poetry',
        description:
          'Executed Poetry is a device that runs code-poems and displays their fleeting traces.\n\nWhen the button is pressed, a short poem written in Python is executed inside the microcontroller. On the e-paper display, the executed poem appears together with its execution count, processing time, and the microcontroller\'s unique public key and signature. These serve as cryptographic proof that the poem was indeed executed on that machine.\n\nThe included poems use Python\'s primitive features to explore philosophical themes such as existence, eternity, and nothingness. One begins an infinite loop only to end it instantly; another defines and deletes a class that never truly exists; yet another returns itself while simultaneously negating itself. In just a few lines, the code oscillates on the boundary between computation and philosophy.\n\nPoems are no longer merely read—they are executed. What we witness are the traces of execution, the epitaphs engraved by the machine itself.\n\nExhibited at "Computational Poetry" exhibition, NEORT++ Gallery, Tokyo, 2025',
        descriptionJa:
          '「Executed Poetry」は、コード詩を実行し、その儚い痕跡を表示するデバイスである。\n\nボタンを押すと、マイクロコントローラ内でPythonで書かれた短い詩が実行される。電子ペーパーディスプレイには、実行された詩とともに、実行回数、処理時間、そしてマイクロコントローラ固有の公開鍵と署名が表示される。これらは、その詩が確かにその機械で実行されたことの暗号学的証明として機能する。\n\n収録された詩は、Pythonの原始的な機能を用いて、存在、永遠、無といった哲学的テーマを探求する。ある詩は無限ループを始めながら即座にそれを終わらせ、別の詩は真に存在することのないクラスを定義して削除し、また別の詩は自らを返しながら同時に自らを否定する。わずか数行のコードが、計算と哲学の境界で揺れ動く。\n\n詩はもはや単に読まれるだけではない——実行されるのだ。私たちが目撃するのは、実行の痕跡、機械自身が刻んだ墓碑銘である。\n\n展覧会「計算する詩」（NEORT++ギャラリー、東京、2025年）にて展示',
        image: '/images/executed-poetry.jpg',
        photos: [
          {
            src: '/images/computational-poetry-exhibition.jpg',
            width: 2400,
            height: 1800,
            caption: '"Computational Poetry", NEORT++, Tokyo, 2025',
            captionJa: '展覧会「計算する詩」NEORT++、東京、2025年',
          },
        ],
        links: [
          {
            url: 'https://executed-poetry.poesy.run',
            label: 'Work site',
            labelJa: '作品サイト',
          },
        ],
        year: '2025',
      },
      {
        name: 'Contract Domino',
        slug: 'works/contract-domino',
        description: `Contract Domino is a work composed of smart contracts deployed on the Ethereum blockchain and the chain of events they set in motion.

The blockchain offers a new "form of trust" as a digital public space—one that holds particular significance for artists working with code. Here, all code runs under shared rules, on shared storage, with every process recorded. As long as the network remains sufficiently decentralized, the code continues to exist "alive." It is not a mere archive, but an ever-open work.
For example, Is Art by Rhea Myers, created in 2015, can still be invoked today, and in 2024 Sarah Friend produced Yesbot, a smart contract that directly connects to it.

I regard this technology as a historical turning point on par with the invention of language, writing, or the printing press. Yet, much of what has been created on it has amounted to meaningless centralized currencies, speculative games, or exploitative schemes—sometimes even involving artists themselves. Exploits of smart contract vulnerabilities have been frequent, and Lawrence Lessig's "Code is Law" has acquired an ironic tone.
One particularly striking example is the change to the SELFDESTRUCT opcode, which once allowed a contract to be completely erased, and was abused to destroy trusted contracts and steal funds. Today, it can only target contracts deployed within the same transaction. This shift gave me a complex feeling toward the act of destruction.

Within this constraint, the work orchestrates the chain destruction of multiple smart contracts. Destruction here means the abandonment of a contract or promise. The 17 contracts correspond to the 17 global goals humanity has pledged to pursue. I have always been conscious of what exists "inside" a smart contract and what remains "outside," much like discerning what is written in a legal document and what is not. For this piece, I inscribed a declaration of humanity's future path into the source code uploaded to Etherscan, though it does not exist inside the contracts themselves.

Interaction is possible in two ways: arranging the dominoes and toppling them in separate transactions, or performing both in a single one. The choice determines whether a contract is truly destroyed, or merely appears to be while in fact persisting. In either case, the act can be repeated indefinitely, as long as the blockchain endures.

The work offers no visual interface. Instead, it provides its GitHub repository, the code and transaction records on Etherscan, and sequence diagrams as interpretive guides.
Conceptual in nature yet grounded in the real resource of the world computer, it enables a direct experience of the creation and destruction of smart contracts—this, I believe, is its defining quality.`,
        descriptionJa: `Contract Dominoは、Ethereumブロックチェーン上にデプロイされたスマートコントラクトと、それらが引き起こす連鎖的な出来事によって構成される作品である。

ブロックチェーンは、デジタルな公共空間として新しい「信頼の形」を提供する——それはコードを扱うアーティストにとって特別な意味を持つ。ここでは、すべてのコードが共有されたルールのもと、共有されたストレージ上で動作し、すべてのプロセスが記録される。ネットワークが十分に分散化されている限り、コードは「生きて」存在し続ける。それは単なるアーカイブではなく、常に開かれた作品である。
例えば、2015年に作られたRhea MyersのIs Artは今日でも呼び出すことができ、2024年にはSarah FriendがそれにつながるスマートコントラクトYesbotを制作した。

私はこの技術を、言語、文字、印刷術の発明に匹敵する歴史的転換点だと考えている。しかし、その上に作られたものの多くは、意味のない中央集権的な通貨、投機的なゲーム、搾取的なスキームに終わっている——時にはアーティスト自身がそれに関わることさえある。スマートコントラクトの脆弱性を突いた攻撃は頻発し、Lawrence Lessigの「Code is Law」は皮肉な響きを帯びるようになった。
特に印象的な例は、SELFDESTRUCTオペコードの変更である。かつてはコントラクトを完全に消去することができ、信頼されたコントラクトを破壊して資金を盗むために悪用された。現在では、同じトランザクション内でデプロイされたコントラクトのみを対象にできる。この変化は、破壊という行為に対して複雑な感情を私に抱かせた。

この制約の中で、本作品は複数のスマートコントラクトの連鎖的な破壊を演出する。ここでの破壊とは、契約や約束の放棄を意味する。17のコントラクトは、人類が追求すると誓った17の目標に対応している。私は常に、スマートコントラクトの「内側」に何が存在し、「外側」に何が残るのかを意識してきた——それは法的文書に何が書かれ、何が書かれていないかを見極めることに似ている。この作品では、人類の未来への宣言をEtherscanにアップロードされたソースコードに刻んだが、それはコントラクト自体の内部には存在しない。

インタラクションは二つの方法で可能である：ドミノを並べることと倒すことを別々のトランザクションで行う方法と、一つのトランザクションで両方を行う方法。その選択によって、コントラクトが本当に破壊されるのか、それとも実際には存続しながら破壊されたように見えるだけなのかが決まる。いずれの場合も、ブロックチェーンが存続する限り、その行為は無限に繰り返すことができる。

この作品はビジュアルインターフェースを提供しない。代わりに、GitHubリポジトリ、Etherscan上のコードとトランザクション記録、そしてシーケンス図を解釈のガイドとして提供する。
本質的にはコンセプチュアルでありながら、ワールドコンピュータの実際のリソースに根ざしており、スマートコントラクトの生成と破壊を直接体験できる——これが本作品の決定的な特質だと私は考えている。`,
        image: '/images/contract-domino.jpg',
        links: [
          {
            url: 'https://contract-domino.poesy.run',
            label: 'Work site',
            labelJa: '作品サイト',
          },
        ],
        year: '2025',
      },
      {
        name: 'DeepSea',
        slug: 'works/deepsea',
        description:
          'This work is an attempt to explore a short poem written in JavaScript through the act of testing. Testing is an important process in software development, and various tools have been developed to verify the execution results of code. This work incorporates Mocha, a testing framework for JavaScript, and repeatedly tests the code in the browser. At the heart of the work is a class named "DeepSea." This class has a recursive constructor, and when instantiated, it stores another instance in an internal variable called "mystery." In most cases, that instance is another instance of the same "DeepSea" class, but when diving deep enough, there is a small probability that an instance of an ancient fish will be stored instead. I regard this kind of structure as a unique value inherent to programming languages. Even without visualization, I believe this structure itself can be called generative art. The testing framework provides a means to unravel and share its internal state. It reveals the gap between expectation and reality, reminding us of the historical event that ancient fish are still alive. I hope this work will inspire reflection on the relationship between testing and code-based artworks.',
        descriptionJa:
          'この作品は、JavaScriptで書かれた短い詩を、テストという行為を通じて探求する試みである。テストはソフトウェア開発において重要なプロセスであり、コードの実行結果を検証するために様々なツールが開発されている。この作品ではJavaScript用のテストフレームワークMochaを組み込み、ブラウザ上でコードのテストを繰り返し行う。作品の中心には「DeepSea」と名付けたクラスがある。このクラスは再帰的なコンストラクタを持ち、インスタンス化されると内部変数「mystery」に別のインスタンスを格納する。そのインスタンスはほとんどの場合、同じ「DeepSea」クラスのインスタンスであるが、深く深く潜った場合、低い確率で古代魚のインスタンスが格納されることがある。私は、このような構造をプログラミング言語の持つ独自の価値と捉えている。視覚化されていなくとも、この構造そのものがジェネラティブアートと呼べるのではないかと考えている。テストフレームワークは、その内部状態を解き明かし、共有する手段を提供する。これは期待と現実のギャップを明らかにし、古代魚がまだ生きているという歴史的な出来事を思い出させる。この作品が、テストとコード作品の関係について考えるきっかけとなることを願っている。',
        links: [
          {
            url: 'https://deepsea.poesy.run',
            label: 'Run the work',
            labelJa: '作品を実行する',
          },
          {
            url: 'https://github.com/avcdsld/deep_sea',
            label: 'Source code',
            labelJa: 'ソースコード',
          },
          {
            url: 'https://www.youtube.com/watch?v=sbUEB13TdcY',
            label: 'Video',
            labelJa: '映像',
          },
          {
            url: 'https://generativeart.or.jp/generative-art-award/generative-art-award-winner-2024',
            label: '1st Japan Generative Art Award, winning works',
            labelJa: '第一回ジェネラティブアート・アワード受賞作品',
          },
          {
            url: 'https://electronicbookreview.com/publications/verificational-reading-code-beyond-interpretation/',
            label: 'Paper: Verificational Reading',
            labelJa: '論文：Verificational Reading',
          },
        ],
        year: '2024',
      },
      {
        name: 'inside window',
        slug: 'works/inside-window',
        description:
          "'inside window' is part of the 'Visual Poetry' group show curated by Atelier. This work merges code poetry and generative art. When executed, it searches for all the functions within the browser's 'window' object, selects one, and calls it. The return from this function call reveals words of an error message that lie deep within the code, unveiling an unimaginably vast horizon. This is an introspective piece where generative art reflects upon itself, representing a completely new form of generative poetry.",
        descriptionJa:
          '「inside window」は、Atelierがキュレーションした「Visual Poetry」グループ展の一部として制作された作品である。この作品はコード詩とジェネラティブアートを融合させている。実行されると、ブラウザの「window」オブジェクト内のすべての関数を検索し、その中から一つを選んで呼び出す。その関数呼び出しの戻り値は、コードの奥深くに眠るエラーメッセージの言葉を明らかにし、想像を超えた広大な地平を開示する。これはジェネラティブアートが自らを内省する作品であり、まったく新しい形のジェネラティブポエトリーを表現している。',
        links: [
          {
            url: 'https://byod2025.web.app/inside-window/',
            label: 'Run the work',
            labelJa: '作品を実行する',
          },
          {
            url: 'https://www.youtube.com/watch?v=KOUrPfp-pdE',
            label: 'Video',
            labelJa: '映像',
          },
          {
            url: 'https://web.archive.org/web/20240721103006/https://www.atelierart.io/post/code-as-poetry-a-dialogue-with-ara-on-inside-window',
            label: 'Interview: Code as Poetry (archived)',
            labelJa: 'インタビュー：Code as Poetry（アーカイブ）',
          },
        ],
        year: '2024',
      },
      {
        name: 'Code Poetry Collection',
        nameJa: 'コード詩集',
        slug: 'works/code-poetry-collection',
        description:
          'Code poetry refers to poems written in programming code. There are many kinds of code poetry: those meant to be read as text like traditional poems, those that make you read the algorithm, those where the execution result matters, those where the execution process matters, those that are interactive, and so on. In this collection, I introduce dozens of code poems I have created. I wrote explanations with simple diagrams so that readers can understand them without knowledge of specific programming languages. These works can only be expressed through code. Code is a new medium of expression. And code is a lot of fun. I hope this book will help you feel even a little of the fascination and possibilities that code holds.',
        descriptionJa:
          'コード詩とは、プログラムのコードで書かれた詩のことである。コード詩には様々なものがある。⼀般的な詩のように⽂章として読ませるもの、アルゴリズムを読ませるもの、実⾏結果が⼤事なもの、実⾏プロセスが⼤事なもの、インタラクションできるもの、などなど。この詩集では、私がつくった数⼗篇のコード詩を紹介している。特定のプログラミング言語の知識がなくてもわかるように、簡単な図とともに解説を書いた。これらの作品は、コードでないと表現できないものだ。コードは新しい表現媒体である。そして、コードはとても楽しい。この本を通して、コードの持つ⾯⽩さや可能性を少しでも感じてもらえたら幸いである。',
        links: [
          {
            url: '/works/code-poetry-collection.pdf',
            label: 'Read the book (PDF)',
            labelJa: '本を読む（PDF）',
          },
          {
            url: 'https://techbookfest.org/product/7dDePxSf3JnzJJrrbPvwnC',
            label: 'Get it at Techbookfest',
            labelJa: '技術書典で入手する',
          },
        ],
        year: '2023',
      },
      {
        name: 'Mnemonic Poetry',
        nameJa: '暗号現代詩',
        slug: 'works/crypto-modern-poetry',
        description:
          'The intersection of cryptography and contemporary poetry—that is this poetry collection, "Mnemonic Poetry: Poems from BIP-39 Mnemonics by GPT-4." This is an attempt to fuse technology and art, cryptography and language, to create a new form of literature. In the world of cryptocurrency, BIP-39 mnemonics are collections of words that serve as keys to protect people\'s assets. However, we must not forget that these words also possess poetic elements. Each word has its background, meaning, sound, and rhyme. In this collection, I harnessed the power of GPT-4 to generate poems based on these mnemonics.',
        descriptionJa:
          '暗号技術と現代詩が交差する点、それがこの詩集『暗号現代詩 – GPT-4 によるニーモニックの詩』である。これは、技術とアート、暗号と言葉が融合し、新しい文学の形を創り出す試みである。暗号通貨の世界では、BIP-39ニーモニックは人々の資産を保護する鍵となる言葉の集まりである。しかし、これらの言葉たちも、詩的な要素を持つことを忘れてはならない。それぞれの言葉には背景や意味、響きや韻がある。この詩集では、GPT-4の能力を駆使して、これらのニーモニックをベースに詩を生成した。',
        links: [
          {
            url: 'https://techbookfest.org/product/fSnqiYMuRa8stmuYMXJhS',
            label: 'Get it at Techbookfest',
            labelJa: '技術書典で入手する',
          },
        ],
        year: '2023',
      },
      {
        name: 'Digital Native Art [Replica]',
        slug: 'works/digital-native-art',
        description: `Code is executable literature. Blockchain creates a completely new digital world where code exists and continues to run. We can create digital-native entities that exist only in this environment. "Digital Native Art" is a smart contract designed with a resource-oriented approach to generate such entities. Anyone can interact with this code and create and destroy things called "art" in the digital world. Please try tapping the button displayed on the tablet. After a few seconds, the state of the digital world will change. While everyone can create art, this artwork also demonstrates the fragility of the connection between the physical and digital worlds by making it difficult to prove who the operator is. The stainless steel plate bears the code of this smart contract. The adjacent monitor displays the real-time duration of the code's execution in the digital world and the number of artworks created or destroyed as a result. The stainless steel plate and the monitor serve as physical replicas of "Digital Native Art". How many years will the stainless steel plate last? How many years have passed since the code was engraved? How many people have been influenced by it? Please experience the differences between the nature of the digital and physical worlds.`,
        descriptionJa: `コードは実行可能な文学である。ブロックチェーンは、コードが存在し動き続ける全く新しいデジタル世界を創り出す。私たちはこの環境にのみ存在するデジタルネイティブな存在を創造することができる。「Digital Native Art」は、そのような存在を生成するためにリソース指向のアプローチで設計されたスマートコントラクトである。誰でもこのコードとインタラクトし、デジタル世界で「アート」と呼ばれるものを創造したり破壊したりすることができる。タブレットに表示されたボタンをタップしてみてほしい。数秒後、デジタル世界の状態が変化する。誰もがアートを創造できる一方で、この作品は操作者が誰であるかを証明することを困難にすることで、物理世界とデジタル世界の接続の脆さも示している。ステンレスの板にはこのスマートコントラクトのコードが刻まれている。隣のモニターには、デジタル世界でのコードの実行時間と、その結果として創造または破壊されたアートワークの数がリアルタイムで表示される。ステンレスの板とモニターは「Digital Native Art」の物理的なレプリカとして機能している。ステンレスの板は何年持つだろうか？コードが刻まれてから何年が経過しただろうか？何人の人々がそれに影響を受けただろうか？デジタル世界と物理世界の性質の違いを体験してほしい。`,
        photos: [
          {
            src: '/images/digital-native-art2.jpg',
            width: 1800,
            height: 1200,
          },
          {
            src: '/images/proof-of-x-exhibition.jpg',
            width: 1800,
            height: 1200,
            caption: 'Proof of X, 2023',
            captionJa: 'Proof of X、2023年',
          },
        ],
        links: [
          {
            url: 'https://proofofx.art/2023/works/ara',
            label: 'Artwork page at Proof of X 2023',
            labelJa: 'Proof of X 2023 の作品ページ',
          },
        ],
        year: '2023',
      },
      {
        name: 'Replicable',
        slug: 'works/replicable',
        description: `This is a special smart contract code that, when executed, replicates a smart contract of the same code as itself. These kinds of programs are known as 'Quines'. This represents one of the earliest Quines written as a smart contract, and is also a work of concrete poetry. Experience a new form of poetry that blends tangible beauty with conceptual elegance.`,
        descriptionJa: `これは、実行されると自分自身と同じコードのスマートコントラクトを複製する特別なスマートコントラクトコードである。この種のプログラムは「クワイン」として知られている。これはスマートコントラクトとして書かれた最初期のクワインの一つであり、同時にコンクリートポエトリー（具体詩）の作品でもある。具象的な美しさと概念的な優雅さを融合させた、新しい形の詩を体験してほしい。`,
        links: [
          {
            url: 'https://x.com/flowverse_/status/1696877694007509466',
            label: 'Introduction by Flowverse',
            labelJa: 'Flowverse による紹介',
          },
        ],
        year: '2023',
      },
      {
        name: 'Async to Sync',
        slug: 'works/async-to-sync',
        description: `The question that I've been trying to answer is "What does it really mean to create art on the blockchain?". And smart contract art provides the answer. Like the randomness in music and generative art, smart contracts also generate contingencies born out of the blockchain. When retrieving the metadata, 12 messages are randomly selected from the thousands of messages logged in the most oldest smart contract "Terra nullius" and given to the generative art code. This is the people's voices and the chain's unique memories. The onchain cutup changing with each metadata refresh forms the fundamental meaning of the existence of the artwork in the visual expression.`,
        descriptionJa: `私がずっと答えようとしてきた問いは「ブロックチェーン上でアートを作るとは本当は何を意味するのか？」である。そしてスマートコントラクトアートがその答えを提供する。音楽やジェネラティブアートにおけるランダム性のように、スマートコントラクトもまたブロックチェーンから生まれる偶然性を生成する。メタデータを取得する際、最も古いスマートコントラクト「Terra nullius」に記録された数千のメッセージから12のメッセージがランダムに選択され、ジェネラティブアートのコードに渡される。これは人々の声であり、チェーン固有の記憶である。メタデータの更新ごとに変化するオンチェーンのカットアップが、視覚表現における作品の存在の根本的な意味を形成している。`,
        links: [
          {
            url: 'https://cryptorecord.kumaleon.com',
            label: 'Work site',
            labelJa: '作品サイト',
          },
        ],
        year: '2023',
      },
      {
        name: 'Lost Language',
        slug: 'works/lost-language',
        description:
          'The world is full of letters and data that can no longer be deciphered, and these are growing in number. The same is true in the digital world. In this work, by loading my original font into p5.js, I expressed the lost language wandering in the digital space.',
        descriptionJa:
          '世界は解読できなくなった文字やデータで溢れており、その数は増え続けている。デジタル世界においても同様である。この作品では、自作のフォントをp5.jsに読み込むことで、デジタル空間を彷徨う失われた言語を表現した。',
        photos: [
          {
            src: '/images/lost-language2.jpg',
            width: 1920,
            height: 1080,
          },
          {
            src: '/images/cawa-tokyo-2022-exhibition.jpg',
            width: 2500,
            height: 1875,
            caption:
              'Crypto Art Week Asia Tokyo 2022, DMM Azabu Satellite, Tokyo',
            captionJa:
              'Crypto Art Week Asia Tokyo 2022、DMM麻布サテライト、東京',
          },
        ],
        links: [
          {
            url: 'https://lost-language.poesy.run',
            label: 'Run the work',
            labelJa: '作品を実行する',
          },
        ],
        year: '2022',
      },
      {
        name: 'Sakutaro Poems NFTs',
        nameJa: '萩原朔太郎 詩のNFT',
        slug: 'works/sakutaro-poems-nfts',
        description: `Thirty-nine poems from Sakutaro Hagiwara's late self-selected collection "Shukumei" have been inscribed on the blockchain as full-on-chain NFTs. These NFTs have a little mysterious property in that their contents change depending on the owner. These NFTs will be issued on multiple blockchains. NFTs can be issued on chains such as Ethereum, Polygon, BSC, Arbitrum, Optimism, Shiden, Avalanche C-Chain, Flow, Tezos, Sui, Aptos, etc. Up to 39 NFTs can be issued for each chain. I like the literary works of Sakutaro Hagiwara. What can we do to add value to this and keep it in the digital space for a long time? How enduring are the NFT standards and SVG data? Which chains should be used to ensure that they remain in place for a long time? This is an experiment that will be conducted many years into the future.`,
        descriptionJa: `萩原朔太郎の晩年の自選詩集『宿命』から39篇の詩を、フルオンチェーンNFTとしてブロックチェーンに刻んだ。これらのNFTは、所有者によって内容が変化するという少し不思議な性質を持っている。これらのNFTは複数のブロックチェーンで発行される。Ethereum、Polygon、BSC、Arbitrum、Optimism、Shiden、Avalanche C-Chain、Flow、Tezos、Sui、Aptosなどのチェーンで発行可能である。各チェーンで最大39個のNFTを発行できる。私は萩原朔太郎の文学作品が好きである。これに価値を付加し、長くデジタル空間に残すために何ができるだろうか？NFT規格やSVGデータはどれほど永続するのか？長く残すためにはどのチェーンを使うべきか？これは何年も先の未来に向けて行われる実験である。`,
        photos: [
          {
            src: '/images/crypto-art-fes-2022-exhibition.jpg',
            width: 2048,
            height: 1536,
            caption: 'Crypto Art Fes 2022, Shibuya Space Edge, Tokyo',
            captionJa: 'Crypto Art Fes 2022、渋谷SPACE EDGE、東京',
          },
          {
            src: '/images/crypto-art-fes-2022-exhibition2.jpg',
            width: 1536,
            height: 2048,
            caption: 'Crypto Art Fes 2022, Shibuya Space Edge, Tokyo',
            captionJa: 'Crypto Art Fes 2022、渋谷SPACE EDGE、東京',
          },
        ],
        links: [
          {
            url: 'https://sakutaro.poesy.run',
            label: 'Work site',
            labelJa: '作品サイト',
          },
        ],
        year: '2022',
      },
      {
        name: 'Smart Contract Art Collection ↗',
        slug: '',
        externalUrls: ['https://ara721.art'],
        image: '/images/smart-contract-art-collection.png',
        year: '2023',
      },
    ],
  },
  {
    name: 'Activities',
    items: [
      {
        name: 'Computational Poetry Exhibition',
        slug: 'activities/computational-poetry-exhibition',
      },
      {
        name: 'JADH 2025',
        slug: 'activities/jadh-2025',
      },
      {
        name: 'JASS 45',
        slug: 'activities/jass-45',
      },
      {
        name: 'Interview by Flowverse',
        slug: 'activities/interview-by-flowverse',
      },
      {
        name: 'Proof of X Exhibition',
        slug: 'activities/proof-of-x-exhibition',
      },
      {
        name: 'CAWA Tokyo 2022 Exhibition',
        slug: 'activities/cawa-tokyo-2022-exhibition',
      },
      {
        name: 'Crypto Art Fes 2022 Exhibition',
        slug: 'activities/crypto-art-fes-2022-exhibition',
      },
    ],
  },
  {
    name: 'Links',
    items: [
      {
        name: 'X',
        slug: '',
        externalUrls: ['https://x.com/arandoros'],
      },
      {
        name: 'Instagram',
        slug: '',
        externalUrls: ['https://www.instagram.com/zeroichiarakawa'],
      },
      {
        name: 'GitHub',
        slug: '',
        externalUrls: ['https://github.com/avcdsld'],
      },
      {
        name: 'note',
        slug: '',
        externalUrls: ['https://note.com/zeroichiarakawa'],
      },
      {
        name: 'Verse',
        slug: '',
        externalUrls: ['https://verse.works/zeroichi-arakawa'],
      },
    ],
  },
];
