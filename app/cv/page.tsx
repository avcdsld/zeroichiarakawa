'use client';

import type { ReactNode } from 'react';
import { t } from '#/lib/i18n';
import { BackLink } from '#/ui/back-link';
import { FadeLink } from '#/ui/fade-link';

export default function Page() {
  return (
    <div className="min-h-[100svh]">
      <BackLink />

      <div className="mx-auto max-w-2xl px-6 py-24 md:px-4">
        {/* Header */}
        <header className="mb-24">
          <h1 className="text-xl text-white">
            {t('Zeroichi Arakawa', '荒川 零一')}
          </h1>
          <p className="mt-2 text-sm text-gray-400">
            {t('code poet', 'コード詩人')}
          </p>
        </header>

        {/* Bio */}
        <Section title={t('BIO', '略歴')}>
          <p className="text-base leading-loose text-gray-300">
            {t(
              'Zeroichi Arakawa explores program code as a medium that is read, tested, and executed. His practice examines the literary and structural beauty of code while foregrounding the experiences produced through verification and runtime environments.',
              'プログラムコードを「読まれ、テストされ、実行される」媒体として捉え、その文学的・構造的な美しさと、検証や実行環境が生む経験を主題に探索と実験を続けている。',
            )}
          </p>
          <p className="mt-4 text-base leading-loose text-gray-300">
            {t(
              'PhD candidate at IAMAS, Japan. Alongside his artistic practice, he researches and writes on the reading of code.',
              '情報科学芸術大学院大学（IAMAS）博士後期課程在籍。制作と並行して、コードを読むことをめぐる研究・執筆を行っている。',
            )}
          </p>
        </Section>

        {/* Selected Works */}
        <Section title={t('SELECTED WORKS', '主要作品')}>
          <WorkItem
            title="assumevalid"
            href="/works/assumevalid"
            desc={t(
              'A blockchain that permits not verifying',
              '検証しないことを許容するブロックチェーン',
            )}
          />
          <WorkItem
            title="upgradeTo(Leviathan)"
            href="/works/leviathan"
            desc={t(
              '100 contracts that turn from a starry sky into Leviathan',
              '星空からリヴァイアサンへ切り替わる100のコントラクト',
            )}
          />
          <WorkItem
            title="BUGCAT"
            href="/works/bugcat"
            desc={t(
              'Smart-contract sculptures embodying historic vulnerabilities',
              '歴史的な脆弱性を体現するスマートコントラクト彫刻',
            )}
          />
          <WorkItem
            title="Executed Poetry"
            href="/works/executed-poetry"
            desc={t(
              'Poems that run on physical devices',
              '物理デバイス上で実行される詩',
            )}
          />
          <WorkItem
            title="DeepSea"
            href="/works/deepsea"
            desc={t(
              'A code-poem exploring system states through testing',
              'テストによりシステム状態を探索するコード詩',
            )}
          />
        </Section>

        {/* Exhibitions */}
        <Section title={t('EXHIBITIONS', '展示')}>
          <CVItemLink
            year="2026.10"
            text={t('Auto-Destructive Art Exhibition', '自己破壊芸術展')}
            venue={t('NEORT++, Tokyo', 'NEORT++, 東京')}
            works="[assumevalid] [upgradeTo(Leviathan)]"
            href="http://two.neort.io/exhibitions/auto_destructive_art"
          />
          <CVItemLink
            year="2026.9"
            text="EMERGENCE"
            venue={t('Kate Vass Galerie', 'Kate Vass Galerie')}
            works="[Executed Poetry for JavaScript]"
            href="https://www.katevassgalerie.com/emergence"
          />
          <CVItemLink
            year="2026.7"
            text="IAMAS OPEN HOUSE 2026"
            venue={t('IAMAS, Online', 'IAMAS, オンライン')}
            works="[BUGCAT｜Feeding]"
            href="https://www.iamas.ac.jp/news/iamas-open-house-2026/"
          />
          <CVItemLink
            year="2026.7"
            text={t('ELO 2026 Online Exhibition', 'ELO 2026 オンライン展示')}
            venue={t(
              'Electronic Literature Organization, Online',
              'Electronic Literature Organization, オンライン',
            )}
            works="[BUGCAT]"
            href="https://projects.cah.ucf.edu/mediaartsexhibits/elo2026/work/16"
          />
          <CVItemLink
            year="2026.5"
            text={t(
              'Kotoruru Indépendant Exhibition',
              '言ルル アンデパンダン展',
            )}
            venue={t('Online (PDF)', 'オンライン（PDF）')}
            works="[Opcode Fountain]"
            href="https://x.com/hasaqui/status/2060300998443446632"
          />
          <CVItemLink
            year="2026.2"
            text="The Latency Ledger"
            venue={t(
              'international mail-art relay across five continents',
              '五大陸を巡る国際メールアート・リレー',
            )}
            works="[Still Alive, Or Not]"
            href="https://aethercavendish.substack.com/p/the-latency-ledger-part-i"
          />
          <CVItemLink
            year="2025.9"
            text={t(
              'Computational Poetry Exhibition',
              '展覧会「計算する詩 / Computational Poetry」',
            )}
            venue={t('NEORT++, Tokyo', 'NEORT++, 東京')}
            works="[BUGCAT] [Executed Poetry] [CodeTEI]"
            href="https://two.neort.io/ja/exhibitions/computational_poetry"
          />
          <CVItemLink
            year="2025.2"
            text="BYOD² (Bring Your Own Data & Display) Exhibition"
            venue={t('MIYASHITA PARK, Tokyo', 'MIYASHITA PARK, 東京')}
            works="[Lost Language] [inside window] [DeepSea]"
            href="https://byod.neort.io/"
          />
          <CVItemLink
            year="2024.11"
            text={t(
              '1st Japan Generative Art Award Exhibition',
              '第一回ジェネラティブアート・アワード受賞作品展',
            )}
            venue={t(
              'Yamaguchi Center for Arts and Media [YCAM]',
              '山口情報芸術センター [YCAM], 山口',
            )}
            works="[DeepSea]"
            href="https://www.ycam.jp/events/2024/exhibition-of-generative-art-award-winning-works/"
          />
          <CVItemLink
            year="2024.4"
            text={t(
              "'Visual Poetry' group show curated by Atelier",
              "'Visual Poetry' グループ展 curated by Atelier",
            )}
            venue={t('fxhash, Online', 'fxhash, オンライン')}
            works="[inside window]"
            href="https://paragraph.com/@collectorscorner/the-art-collectors-corner-or-issue-7"
          />
          <CVItemLink
            year="2024.1"
            text="DIG SHIBUYA - Proof of X: Decoding PFP Culture"
            venue={t('GALLERY X BY PARCO, Tokyo', 'GALLERY X BY PARCO, 東京')}
            works="[Async to Sync]"
            href="https://proofofx.art/"
          />
          <CVItemLink
            year="2023.9"
            text="art stage OSAKA 2023 - Proof of X"
            venue={t('Grand Cube Osaka, Osaka', 'グランキューブ大阪, 大阪')}
            works="[Digital Native Art]"
            href="https://www.artstageosaka.com/archives/2023"
          />
          <CVItemLink
            year="2023.6"
            text="Proof of X 2023"
            venue={t('THE FACE DAIKANYAMA, Tokyo', 'THE FACE DAIKANYAMA, 東京')}
            works="[Digital Native Art]"
            href="https://proofofx.art/2023"
          />
          <CVItemLink
            year="2022.9"
            text="Crypto Art Week Asia Tokyo 2022"
            venue={t('DMM Azabu Satellite, Tokyo', 'DMM 麻布サテライト, 東京')}
            works="[Lost Language]"
            href="https://web.archive.org/web/20240301045832/http://cryptoart.tokyo/cawatokyo2022/"
          />
          <CVItemLink
            year="2022.7"
            text="Crypto Art Fes 2022"
            venue={t('Shibuya Space Edge, Tokyo', '渋谷SPACE EDGE, 東京')}
            works={t('[Sakutaro Poems NFTs]', '[萩原朔太郎 詩のNFT]')}
            href="https://voix.jp/biz/news/56573/"
          />
        </Section>

        {/* Curation */}
        <Section title={t('CURATION', 'キュレーション')}>
          <CVItemLink
            year="2025.9"
            text={t(
              'Computational Poetry Exhibition',
              '展覧会「計算する詩 / Computational Poetry」',
            )}
            venue={t('NEORT++, Tokyo', 'NEORT++, 東京')}
            works={t(
              'Co-curator, with Yusuke Shono',
              '共同キュレーター（Yusuke Shono と共同）',
            )}
            href="https://two.neort.io/ja/exhibitions/computational_poetry"
          />
        </Section>

        {/* Other */}
        <Section title={t('OTHER', 'その他')}>
          <CVItem
            year="2026.4"
            text={
              <>
                {t(
                  'Doc(k)s (French experimental poetry review), 5e série, hors-série « Japon » — works published',
                  'フランスの実験詩誌『Doc(k)s』第5シリーズ 日本特集号 — 作品掲載',
                )}{' '}
                <span className="inline-block text-gray-400">
                  [
                  <a
                    href="https://youtu.be/sbUEB13TdcY"
                    target="_blank"
                    rel="noreferrer"
                    className="transition-opacity hover:opacity-50"
                  >
                    DeepSea
                  </a>
                  ]
                </span>{' '}
                <span className="inline-block text-gray-400">
                  [
                  <a
                    href="https://youtu.be/KOUrPfp-pdE"
                    target="_blank"
                    rel="noreferrer"
                    className="transition-opacity hover:opacity-50"
                  >
                    inside window
                  </a>
                  ]
                </span>{' '}
                <span className="inline-block text-gray-400">[嘘.nako]</span>
              </>
            }
          />
          <CVItemWithLink
            year="2026.2"
            linkText={t(
              '"Shape of c(>_<。)" (KAOMOZI) — pamphlet contribution [440]',
              '「Shape of c(>_<。)」（KAOMOZI）— パンフレット寄稿 [440]',
            )}
            href="https://kaomozi.bandcamp.com/merch/shape-of-c-performance-pamphlet-standard-edition"
          />
          <CVItem
            year="2025.10"
            text={t(
              <a
                href="https://themassage.jp/en/archives/27052"
                target="_blank"
                rel="noreferrer"
                className="transition-opacity hover:opacity-50"
              >
                &quot;Computational Poetry: Thinking in the Language of
                Code&quot; (MASSAGE MAGAZINE) — article
              </a>,
              <a
                href="https://themassage.jp/archives/26979"
                target="_blank"
                rel="noreferrer"
                className="transition-opacity hover:opacity-50"
              >
                「計算する詩 — コードという言語で思考すること」（MASSAGE
                MAGAZINE）— <span className="inline-block">記事執筆</span>
              </a>,
            )}
          />
        </Section>

        {/* Publications */}
        <Section title={t('PUBLICATIONS', '論文')}>
          <PublicationItem
            year="2026.12"
            title={t(
              '「スマートコントラクト作品における生産的不在：空所がコードを生むとき」 (in Japanese)',
              '「スマートコントラクト作品における生産的不在：空所がコードを生むとき」',
            )}
            href="https://doi.org/10.60236/semioticstudies.4_2"
            venue={t(
              'The Japanese Journal of Semiotic Studies 4(1), pp. 15-28 (peer-reviewed)',
              '『記号学研究』第4巻第1号、15-28頁（査読あり）',
            )}
            doi="10.60236/semioticstudies.4_2"
          />
          <PublicationItem
            year="2026.6"
            title={t(
              '"Verificational Reading: Code Beyond Interpretation"',
              '「Verificational Reading: Code Beyond Interpretation」',
            )}
            href="https://electronicbookreview.com/publications/verificational-reading-code-beyond-interpretation/"
            venue={t(
              'electronic book review (peer-reviewed)',
              'electronic book review（査読あり）',
            )}
            doi="10.64773/kf7r-g2b3"
          />
        </Section>

        {/* Presentations */}
        <Section title={t('PRESENTATIONS', '発表')}>
          <CVItemWithLink
            year="2025.9"
            linkText={t(
              'The 14th Conference of Japanese Association for Digital Humanities (JADH2025)',
              'The 14th Conference of Japanese Association for Digital Humanities (JADH2025)',
            )}
            href="https://jadh2025.hmt.osaka-u.ac.jp/program"
            desc={t(
              '"CodeTEI: A TEI Extension and PoC System for Executable Poetry"',
              '「CodeTEI: A TEI Extension and PoC System for Executable Poetry」',
            )}
          />
          <CVItemWithLink
            year="2025.7"
            linkText={t(
              'Japanese Association for Semiotic Studies 45th Annual Conference',
              '日本記号学会第45回大会',
            )}
            href="https://www.jassweb.jp/?page_id=4814"
            desc={t(
              '"Sign Transposition in Code Poetry and the Application of Peircean Sign Classification"',
              '「コードポエトリーにおける記号転位とパース記号分類の応用」',
            )}
          />
        </Section>

        {/* Awards */}
        <Section title={t('AWARDS', '受賞')}>
          <CVItemWithLink
            year="2024.9"
            linkText={t(
              '1st Japan Generative Art Award — Selected Work',
              '第一回ジェネラティブアート・アワード — 入賞',
            )}
            href="https://generativeart.or.jp/generative-art-award/generative-art-award-winner-2024"
          />
        </Section>

        {/* Education */}
        <Section title={t('EDUCATION', '学歴')}>
          <CVItem
            year="2024–"
            text={t(
              'PhD Program, IAMAS, Japan',
              '博士後期課程　情報科学芸術大学院大学（IAMAS）',
            )}
          />
          <CVItem
            year="2013"
            text={t(
              'M.S., Biological Sciences — Osaka University',
              '修士（理学） 大阪大学',
            )}
          />
          <CVItem
            year="2011"
            text={t(
              'B.S., Computer Science — Kyushu Institute of Technology',
              '学士（情報工学） 九州工業大学',
            )}
          />
          <CVItem
            year="2009"
            text={t(
              'National Institute of Technology, Kagoshima College — Information Engineering',
              '鹿児島高専 情報工学科',
            )}
          />
        </Section>

        {/* Contact */}
        <section className="mt-24 border-t border-gray-800 pt-8">
          <div className="flex flex-wrap gap-6 text-sm text-gray-400">
            <a
              href="mailto:codeartstudies@gmail.com"
              className="transition-opacity hover:opacity-50"
            >
              Email
            </a>
            <a
              href="https://github.com/avcdsld"
              target="_blank"
              rel="noreferrer"
              className="transition-opacity hover:opacity-50"
            >
              GitHub
            </a>
            <a
              href="https://x.com/arandoros"
              target="_blank"
              rel="noreferrer"
              className="transition-opacity hover:opacity-50"
            >
              X
            </a>
            <a
              href="https://www.instagram.com/zeroichiarakawa"
              target="_blank"
              rel="noreferrer"
              className="transition-opacity hover:opacity-50"
            >
              Instagram
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}

function Section({
  title,
  children,
}: {
  title: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="mb-16">
      <h2 className="mb-6 text-xs tracking-[0.3em] text-gray-400">{title}</h2>
      <div className="space-y-3">{children}</div>
    </section>
  );
}

function CVItem({ year, text }: { year: string; text: ReactNode }) {
  return (
    <div className="flex gap-4 text-sm">
      <span className="w-16 flex-shrink-0 text-gray-400">{year}</span>
      <span className="text-gray-300">{text}</span>
    </div>
  );
}

function WorkItem({
  title,
  href,
  desc,
}: {
  title: ReactNode;
  href?: string;
  desc: ReactNode;
}) {
  return (
    <div className="text-sm">
      {href ? (
        // A work page reached from here should return here, which needs a
        // client navigation rather than a fresh document.
        <FadeLink
          href={href}
          className="text-gray-300 transition-opacity hover:opacity-50"
        >
          {title}
        </FadeLink>
      ) : (
        <span className="text-gray-300">{title}</span>
      )}
      <span className="text-gray-400"> — {desc}</span>
    </div>
  );
}

// Each [title] stays in one piece when the line wraps.
function Works({ children }: { children: ReactNode }) {
  const parts =
    typeof children === 'string' ? children.split(/(?<=\]) /) : [children];
  return (
    <>
      {parts.map((part, i) => (
        <span key={i}>
          {i > 0 && ' '}
          <span className="inline-block text-gray-400">{part}</span>
        </span>
      ))}
    </>
  );
}

function CVItemLink({
  year,
  text,
  venue,
  works,
  href,
}: {
  year: string;
  text: ReactNode;
  venue: ReactNode;
  works: ReactNode;
  href: string;
}) {
  return (
    <div className="flex gap-4 text-sm">
      <span className="w-16 flex-shrink-0 text-gray-400">{year}</span>
      <span className="text-gray-300">
        <a
          href={href}
          target="_blank"
          rel="noreferrer"
          className="transition-opacity hover:opacity-50"
        >
          {text}
        </a>
        <span className="inline-block text-gray-400">（{venue}）</span>{' '}
        <Works>{works}</Works>
      </span>
    </div>
  );
}

function PublicationItem({
  year,
  title,
  href,
  venue,
  doi,
}: {
  year: string;
  title: ReactNode;
  href: string;
  venue: ReactNode;
  doi?: string;
}) {
  return (
    <div className="flex gap-4 text-sm">
      <span className="w-16 flex-shrink-0 text-gray-400">{year}</span>
      <span className="text-gray-300">
        <a
          href={href}
          target="_blank"
          rel="noreferrer"
          className="transition-opacity hover:opacity-50"
        >
          {title}
        </a>
        　<span className="inline-block text-gray-400">{venue}</span>
        {doi && (
          <>
            {' '}
            <a
              href={`https://doi.org/${doi}`}
              target="_blank"
              rel="noreferrer"
              className="text-gray-400 transition-opacity hover:opacity-50"
            >
              doi:{doi}
            </a>
          </>
        )}
      </span>
    </div>
  );
}

function CVItemWithLink({
  year,
  linkText,
  href,
  desc,
}: {
  year: string;
  linkText: ReactNode;
  href: string;
  desc?: ReactNode;
}) {
  return (
    <div className="flex gap-4 text-sm">
      <span className="w-16 flex-shrink-0 text-gray-400">{year}</span>
      <span className="text-gray-300">
        <a
          href={href}
          target="_blank"
          rel="noreferrer"
          className="transition-opacity hover:opacity-50"
        >
          {linkText}
        </a>
        {desc && (
          <>
            　<span className="inline-block text-gray-400">{desc}</span>
          </>
        )}
      </span>
    </div>
  );
}
