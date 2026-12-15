import React from 'react';
import Link from '@docusaurus/Link';
import ScrambleText from './ScrambleText';

const IconShield = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 2L3 7v5c0 5.25 3.75 10.05 9 11 5.25-.95 9-5.75 9-11V7l-9-5z" />
    <path d="M9 12l2 2 4-4" />
  </svg>
);

const IconLock = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </svg>
);

const IconWifi = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M1.42 9A16 16 0 0 1 22.58 9" />
    <path d="M5 12.55a11 11 0 0 1 14.08 0" />
    <path d="M10.54 17.09a5 5 0 0 1 2.92 0" />
    <circle cx="12" cy="20" r="1" fill="currentColor" />
  </svg>
);

const IconDAG = () => (
  <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="3" width="7" height="7" />
    <rect x="14" y="3" width="7" height="7" />
    <rect x="3" y="14" width="7" height="7" />
    <rect x="14" y="14" width="7" height="7" />
    <path d="M10 10l4 4" />
    <path d="M14 10l-4 4" />
  </svg>
);

const IconZKRollups = () => (
  <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 2L3 7l9 5 9-5-9-5z" />
    <path d="M3 17l9 5 9-5" />
    <path d="M3 12l9 5 9-5" />
  </svg>
);

const IconEthereum = () => (
  <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 2l9 6-9 6-9-6 9-6z" />
    <path d="M3 14l9 8 9-8" />
  </svg>
);

const MISSION_PILLARS = [
  {
    number: '01',
    title: 'Multi-Layer Stack',
    description: 'Ethereum for settlement, the JMDT Layer 2 network for execution and consensus, and Layer 3 applications on top.',
  },
  {
    number: '02',
    title: 'STARK Data-Integrity Proofs',
    description: 'Auspex, an in-house STARK prover, makes committed block data tamper-evident. No trusted setup.',
  },
  {
    number: '03',
    title: 'Self-Sovereign Identity',
    description: 'Every account has a pseudonymous did:jmdt identifier bound to its key pair.',
  },
];

const STACK_CARDS = [
  {
    level: 'L3',
    title: 'Applications',
    description: 'SuperJ and Hercules share a data lake (work in progress). The Layer 3 DAG is planned.',
    color: 'var(--nb-yellow)',
    Icon: IconDAG,
  },
  {
    level: 'L2',
    title: 'JMDT Network',
    description: 'EVM-compatible Layer 2 with AVC consensus, the Ordo block builder and Auspex proofs.',
    color: 'var(--nb-blue)',
    Icon: IconZKRollups,
  },
  {
    level: 'L1',
    title: 'Ethereum',
    description: 'Settlement layer: JMDTSettlement records committed ranges of JMDT blocks.',
    color: 'var(--nb-orange)',
    Icon: IconEthereum,
  },
];

const LATEST_INSIGHTS = [
  { label: 'INTRODUCTION', href: '/docs/intro', desc: 'Overview of JMDT' },
  { label: 'ARCHITECTURE', href: '/docs/architecture', desc: 'System architecture' },
  { label: 'AVC CONSENSUS', href: '/docs/bft', desc: 'Consensus mechanism' },
  { label: 'PROOFS', href: '/docs/zk', desc: 'Auspex STARK proofs' },
  { label: 'IDENTITY', href: '/docs/did', desc: 'did:jmdt identifiers' },
  { label: 'SMART CONTRACTS', href: '/docs/smart-contract', desc: 'EVM deployment' },
];

const FAQ_ITEMS = [
  {
    q: "What is JMDT?",
    a: "JMDT (Jupiter Meta Data Token) is the native coin and the name of an EVM-compatible Layer 2 network that settles to Ethereum, operated by Jupiter Meta Labs. Blocks are built by Ordo, finalised by a committee of up to seven JMDN nodes using Asynchronous Validation Consensus (AVC), stored in ThebeDB and proved by Auspex, an in-house STARK prover.",
  },
  {
    q: "Is JMDT compatible with Ethereum/EVM?",
    a: "Yes. JMDT runs an EVM with all forks up to Shanghai behind a standard Ethereum JSON-RPC interface, so MetaMask, ethers, viem, Foundry and Hardhat work without changes. Contracts compiled for the shanghai target run unchanged. Cancun features such as transient storage and blob transactions are not available yet.",
  },
  {
    q: "What is Ordo?",
    a: "Ordo is Jupiter Meta Labs' block builder for JMDT, formerly called the Orchestrator. It takes pending transactions from the Mempool Routing Engine, forms blocks, obtains a proof of each block from Auspex, submits blocks to JMDN for consensus, and commits ranges of blocks to Ethereum.",
  },
  {
    q: "How does AVC consensus work?",
    a: "For each block a committee of up to seven JMDN nodes is seated. The committee runs two phases, PREPARE and COMMIT, and a phase succeeds when at least two thirds of the committee (rounded up; 5 of 7) have signed. Votes are BLS signatures aggregated into one certificate per block.",
  },
  {
    q: "What do JMDT's STARK proofs prove?",
    a: "Auspex proofs are data-integrity proofs: they show that a range of blocks is correctly hash-linked and that each block's hash is computed from its transactions. They do not yet prove signature validity, state transitions or EVM execution. Validity proofs are on the roadmap.",
  },
  {
    q: "How does JMDT settle to Ethereum?",
    a: "The JMDTSettlement contract on Ethereum mainnet records committed ranges of JMDT blocks. It accepts a batch when three of four committee attesters sign it. It does not verify the STARK on chain today; on-chain verification is on the roadmap.",
  },
  {
    q: "How are fees calculated on JMDT?",
    a: "JMDT charges a fixed base price of 35 gwei per unit of gas instead of a market base fee. A type-2 transaction pays the lower of maxFeePerGas and 35 gwei plus tip. The fee is the gas limit multiplied by the effective gas price, and unused gas is not refunded.",
  },
  {
    q: "What is the supply of JMDT?",
    a: "The supply is fixed at 1,000,000,000 JMDT. The protocol issues no new tokens, and rewards come only from transaction fees.",
  },
  {
    q: "What is a did:jmdt identifier?",
    a: "Every JMDT account has a decentralised identifier of the form did:jmdt:<issuer>:<address>, created when the account first receives a transfer. It is a pseudonymous handle bound to a key pair and carries no personal data. Identity verification is performed by applications such as SuperJ.",
  },
  {
    q: "Is the JMDT network secure against quantum computing?",
    a: "Auspex proofs rest only on hash functions and the FRI protocol. The signatures used in consensus (BLS on BN256) and by settlement attesters (secp256k1 ECDSA) are not post-quantum today; replacing them with post-quantum signature schemes is on the roadmap, targeted for completion by Q2 2027.",
  },
  {
    q: "Are staking, governance and the Layer 3 DAG live?",
    a: "No. Staking and slashing are built and opt-in but not enabled yet. On-chain governance is not implemented; the Jupiter Meta Labs Foundation governs the protocol today. The Layer 3 DAG is planned; SuperJ and Hercules run as Layer 3 applications sharing a data lake that is work in progress.",
  },
  {
    q: "How do I set up the JMDT Testnet in my wallet?",
    a: "To add JMDT Testnet to an EVM wallet, use RPC URL https://testnetrpc.jmdt.io and Chain ID 8000800 (Network name: JMDT Testnet, Currency symbol: tJMDT, Block explorer: https://explorer.jmdt.io/testnet). After saving, switch your wallet to the Testnet network. Testnet tokens (tJMDT, 1 trillion pre-mined) are free and carry no value.",
  },
  {
    q: "Where can I get Testnet JMDT tokens?",
    a: "Testnet JMDT tokens (tJMDT) are free via the JMDT Faucet at https://faucet.jmdt.io — connect a wallet or paste your address to claim tokens for development and testing.",
  },
  {
    q: "How do I buy JMDT?",
    a: "JMDT is available on Coinstore (JMDT/USDT pair) and trades on PancakeSwap v3 on BNB Chain.",
  },
];

export default function JmdtHomeNeubrutalismBody() {
  return (
    <>
      <header className="homeHero">
        <div className="homeHeroDots" aria-hidden="true" />

        <div className="section-container homeHeroGrid">
          {/* Left copy */}
          <div className="homeHeroCopy">
            <p className="homeEyebrow">
              <ScrambleText text="THE" baseColor="#C4C7C8" triggerOnMount={true} />{' '}
              <ScrambleText text="TRUTH" baseColor="#FFFFFF" triggerOnMount={true} />{' '}
              <ScrambleText text="LAYER" baseColor="#C4C7C8" triggerOnMount={true} />{' '}
              <ScrambleText text="FOR" baseColor="#FFFFFF" triggerOnMount={true} />{' '}
              <ScrambleText text="VERIFIABLE" baseColor="#C4C7C8" triggerOnMount={true} />{' '}
              <ScrambleText text="INFORMATION" baseColor="#FFFFFF" triggerOnMount={true} />
            </p>

            <h1 className="homeH1">
              Build<br />On JMDT
            </h1>

            <p className="homeSubtitle">
              <span className="subDim">Privacy-</span><span className="subBright">Preserving </span>
              <span className="subDim">Ethereum </span>
              <span className="subBright">Layer 2 </span>
              <span className="subDim">Blockchain –</span>
              <br />
              <span className="subBright">Powered by </span>
              <span className="subDim">Zero-Knowledge </span>
              <span className="subBright">Proofs, Decentralized</span>
              <br />
              <span className="subBright">Identity, </span>
              <span className="subDim">and </span>
              <span className="subBright">AVC Consensus.</span>
            </p>

            <div className="homeCtaRow">
              <Link className="homeBtnPrimary" to="/docs/intro">
                Start Building <img src="/icons/black_right_arrow.svg" alt="Arrow Right" className="" />
              </Link>
              <Link className="homeBtnSecondary" to="https://jmdt.io" target="_blank" rel="noopener noreferrer">
                JMDT.IO <img src="/icons/white_arrow.svg" alt="Arrow Right" className="" />
              </Link>
            </div>

            <Link className="homeTelegramBtn" to="https://t.me/jmdtblockchain" target="_blank" rel="noopener noreferrer">
              JOIN TELEGRAM GROUP
              <img src="/icons/join_telegram_arrow.svg" alt="" width="15" height="10" />
            </Link>

            {/* Official venue — logo links to the JMDT/USDT pair */}
            <div className="homeListingChip">
              LISTED ON
              <a
                href="https://www.coinstore.com/spot/JMDTUSDT"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Trade JMDT/USDT on Coinstore"
                className="homeChipVenue"
              >
                <img src="/img/coinstore_logo.png" alt="Coinstore" style={{ height: 18, width: 'auto', display: 'block' }} />
              </a>
              <span className="homeListingPair">JMDT/USDT</span>
            </div>
          </div>

          {/* Search bar — mobile only, sits above the card.
              Opens the same Zara search/chat overlay as the floating FAB. */}
          <div className="mobileSearchWrap">
            <button
              type="button"
              className="mobileSearchBox"
              onClick={() => window.dispatchEvent(new CustomEvent('jmdt:open-search'))}
            >
              <img src="/icons/search_icon.svg" alt="" width="16" height="16" />
              <span>Search docs</span>
            </button>
          </div>

          {/* Right card */}
          <aside className="homeHeroSide">
            <div className="homeStatement">
              <div className="homeStatementTitle">
                Verified Humans Own<br />Their Data.
              </div>

              <div className="homeStatementDivider" />

              <p className="homeStatementLead">
                Enterprises <span className="stHighlight">Access</span> Verified <span className="stHighlight">Insights</span>.<br />
                <span className="stHighlight">Privacy</span> Is Preserved <span className="stHighlight">By Design</span>.
              </p>

              <div className="homeStatementDivider" />

              <div className="homeIconGrid">
                <div className="homeIconRow">
                  <span className="homeIconRowIcon">
                    <img src="/icons/tamper_icon.svg" alt="" width="32" height="32" />
                  </span>
                  <span className="homeIconRowTitle">
                    <ScrambleText
                      text="Tamper-Proof Truth"
                      highlight="Truth"
                      baseColor="#A2A2A2"
                      highlightColor="#FFFFFF"
                    />
                  </span>
                </div>
                <div className="homeIconRow">
                  <span className="homeIconRowIcon">
                    <img src="/icons/zk_privacy_icon.svg" alt="" width="32" height="32" />
                  </span>
                  <span className="homeIconRowTitle">
                    <ScrambleText
                      text="STARK Integrity Proofs"
                      highlight="Integrity"
                      baseColor="#A2A2A2"
                      highlightColor="#FFFFFF"
                    />
                  </span>
                </div>
                <div className="homeIconRow">
                  <span className="homeIconRowIcon">
                    <img src="/icons/self_sovereign_icon.svg" alt="" width="32" height="32" />
                  </span>
                  <span className="homeIconRowTitle">
                    <ScrambleText
                      text="Self-Sovereign Identity"
                      highlight="Sovereign"
                      baseColor="#A2A2A2"
                      highlightColor="#FFFFFF"
                    />
                  </span>
                </div>
              </div>
            </div>
          </aside>
        </div>

      </header>

      {false && <main className="homeMain">
        <section className="homeSection">
          <h2 className="homeSectionTitle">Our Mission</h2>
          <p className="homeSectionLead">
            JupiterMetaLabs has built the Antidote: a Web3 ecosystem where verified humans contribute authentic data they own — and earn from insights that previously enriched everyone but them.
          </p>
          <div className="homePillarGrid">
            {MISSION_PILLARS.map((p) => (
              <div key={p.number} className="homePillar glass-panel">
                <div className="homePillarNumber">{p.number}</div>
                <div className="homePillarTitle">{p.title}</div>
                <p className="homePillarDesc">{p.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="homeSection">
          <h2 className="homeSectionTitle">JMDT Stack Architecture</h2>
          <div className="homeCardGrid">
            {STACK_CARDS.map((c) => (
              <div key={c.level} className="homeStackCard glass-panel">
                <div className="homeStackIconWrap" style={{ color: c.color }}>
                  <c.Icon />
                </div>
                <div className="homeStackLevel" style={{ color: c.color }}>
                  {c.level} LAYER
                </div>
                <div className="homeStackTitle">{c.title}</div>
                <p className="homeStackDesc">{c.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="homeSection">
          <h2 className="homeSectionTitle">Latest Insights</h2>
          <p className="homeSectionLead">From the JMDT Labs — quick-start docs cards.</p>
          <div className="homeCardGrid homeCardGrid--insights">
            {LATEST_INSIGHTS.map((i) => (
              <Link key={i.href} to={i.href} className="homeInsightCard glass-panel">
                <div className="homeInsightLabel" style={{ color: 'var(--nb-orange)' }}>
                  {i.label}
                </div>
                <div className="homeInsightDesc">{i.desc}</div>
                <div className="homeInsightArrow">Read &rarr;</div>
              </Link>
            ))}
          </div>
        </section>

        <section className="homeSection">
          <h2 className="homeSectionTitle">Frequently Asked Questions</h2>
          <div className="homeFaqGrid">
            {FAQ_ITEMS.map((item, idx) => (
              <div key={item.q} className="homeFaqItem glass-panel">
                <div className="homeFaqIndex">{String(idx + 1).padStart(2, '0')}</div>
                <div className="homeFaqQ">{item.q}</div>
                <p className="homeFaqA">{item.a}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="homeSection homeSection--community">
          <div className="homeCommunityPanel glass-panel">
            <div className="homeCommunityTitle">Still have questions? Join our community.</div>
            <a
              className="button button--primary button--lg homeCommunityButton"
              href="https://t.me/jmdtblockchain"
              target="_blank"
              rel="noopener noreferrer"
            >
              Join Telegram Group &rarr;
            </a>
          </div>
        </section>
      </main>}
    </>
  );
}
