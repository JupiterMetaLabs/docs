import React, { useEffect } from 'react';
import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';
import Lenis from 'lenis';
import JmdtHomeNeubrutalismBody from '../components/JmdtHomeNeubrutalismBody';

// SVG icon components — no emoji
const IconShield = () => (
  <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 2L3 7v5c0 5.25 3.75 10.05 9 11 5.25-.95 9-5.75 9-11V7l-9-5z" />
    <path d="M9 12l2 2 4-4" />
  </svg>
);

const IconLayers = () => (
  <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polygon points="12 2 2 7 12 12 22 7 12 2" />
    <polyline points="2 17 12 22 22 17" />
    <polyline points="2 12 12 17 22 12" />
  </svg>
);

const IconCode = () => (
  <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polyline points="16 18 22 12 16 6" />
    <polyline points="8 6 2 12 8 18" />
  </svg>
);

const IconNetwork = () => (
  <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="5" r="2" />
    <circle cx="5" cy="19" r="2" />
    <circle cx="19" cy="19" r="2" />
    <line x1="12" y1="7" x2="5" y2="17" />
    <line x1="12" y1="7" x2="19" y2="17" />
    <line x1="5" y1="19" x2="19" y2="19" />
  </svg>
);

const FeatureList = [
  {
    title: 'THE TRUTH LAYER',
    Icon: IconShield,
    color: 'var(--nb-orange)',
    description: (
      <>
        Committed block data on JMDT is tamper-evident: every block is hash-linked, proved by the Auspex STARK prover, and ranges of blocks are recorded on Ethereum.
      </>
    ),
  },
  {
    title: 'STARK INTEGRITY PROOFS',
    Icon: IconLayers,
    color: 'var(--nb-blue)',
    description: (
      <>
        Auspex, an in-house FRI-based STARK prover with no trusted setup, proves that blocks are correctly formed and hash-linked. Validity proofs of execution are on the roadmap.
      </>
    ),
  },
  {
    title: 'DECENTRALIZED IDENTITY',
    Icon: IconNetwork,
    color: 'var(--nb-yellow)',
    description: (
      <>
        Every account has a pseudonymous did:jmdt identifier bound to its key pair. It carries no personal data; identity verification is done by applications such as SuperJ.
      </>
    ),
  },
  {
    title: 'EVM COMPATIBLE',
    Icon: IconCode,
    color: 'var(--nb-orange)',
    description: (
      <>
        Full Ethereum Virtual Machine compatibility — deploy existing Solidity contracts without modification using Hardhat, Foundry, or any standard EVM toolchain.
      </>
    ),
  },
];

const NetworkStats = [
  { label: 'Mainnet Chain ID', value: '7000700' },
  { label: 'Testnet Chain ID', value: '8000800' },
  { label: 'Settlement', value: 'Ethereum' },
  { label: 'Consensus', value: 'AVC' },
  { label: 'Compatibility', value: 'EVM' },
];

export default function Home() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <Layout title="JMDT Documentation" description="The Truth Layer for Verifiable Information — Ethereum Layer 2 blockchain with Zero-Knowledge Proofs and Decentralized Identity.">

      {/* SEO & Open Graph Meta Tags */}
      <Head>
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-8N3L9Z2Z9X"></script>
        <script>
          {`
window.dataLayer = window.dataLayer || [];
function gtag() { dataLayer.push(arguments); }
gtag('js', new Date());
gtag('config', 'G-8N3L9Z2Z9X');
`}
        </script>

        {/* SEO Metadata */}
        <title>JMDT — The Truth Layer for Verifiable Information</title>
        <meta name="description" content="JMDT is an EVM-compatible Layer 2 network that settles to Ethereum, with AVC consensus, the Ordo block builder, ThebeDB storage and Auspex STARK data-integrity proofs." />
        <meta name="keywords" content="JMDT, Blockchain, Ethereum Layer 2, ZK Proofs, Web3, Decentralized Identity, L2 Blockchain, Smart Contracts, AVC consensus, JMDN node, Ordo, Auspex, STARK, Truth Layer, JupiterMetaLabs" />
        <meta name="author" content="JupiterMetaLabs" />
        <link rel="canonical" href="https://docs.jmdt.io/" />

        {/* Favicon */}
        <link rel="icon" type="image/png" href="/img/Frame_12.png" />
        <link rel="apple-touch-icon" href="/img/Frame_12.png" />

        {/* Open Graph */}
        <meta property="og:title" content="JMDT — The Truth Layer for Verifiable Information" />
        <meta property="og:description" content="Privacy-preserving, scalable Ethereum Layer 2 blockchain with Zero-Knowledge Proofs and Decentralized Identity." />
        <meta property="og:url" content="https://docs.jmdt.io/" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://jmdt.io/og-new.png" />
        <meta property="og:image:alt" content="JMDT — The Truth Layer" />
        <meta property="og:site_name" content="JMDT Docs" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="JMDT — The Truth Layer for Verifiable Information" />
        <meta name="twitter:description" content="Ethereum Layer 2 blockchain with ZK proofs, Decentralized Identity, and AVC consensus." />
        <meta name="twitter:image" content="https://jmdt.io/og-new.png" />
        <meta name="twitter:site" content="@JMDT" />

        {/* Publish / Update Date */}
        <meta name="article:published_time" content="2025-01-01T00:00:00Z" />
        <meta name="article:modified_time" content="2026-03-17T00:00:00Z" />

        {/* AEO + SEO: Organization, WebSite, SoftwareApplication JSON-LD */}
        <script type="application/ld+json">{`
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://jmdt.io/#organization",
      "name": "JupiterMetaLabs",
      "url": "https://jmdt.io",
      "logo": {
        "@type": "ImageObject",
        "url": "https://docs.jmdt.io/img/jmdt_logo.png"
      },
      "sameAs": ["https://github.com/JupiterMetaLabs"],
      "description": "JupiterMetaLabs builds JMDT — a privacy-preserving, scalable Ethereum Layer 2 blockchain using Zero-Knowledge Proofs and Decentralized Identity."
    },
    {
      "@type": "WebSite",
      "@id": "https://docs.jmdt.io/#website",
      "url": "https://docs.jmdt.io",
      "name": "JMDT Documentation",
      "description": "Official technical documentation for the JMDT Ethereum Layer 2 blockchain — The Truth Layer for Verifiable Information.",
      "publisher": { "@id": "https://jmdt.io/#organization" },
      "inLanguage": "en-US",
      "dateModified": "2026-12-15",
      "potentialAction": {
        "@type": "SearchAction",
        "target": {
          "@type": "EntryPoint",
          "urlTemplate": "https://docs.jmdt.io/search?q={search_term_string}"
        },
        "query-input": "required name=search_term_string"
      }
    },
    {
      "@type": "WebPage",
      "@id": "https://docs.jmdt.io/#webpage",
      "url": "https://docs.jmdt.io",
      "name": "JMDT — The Truth Layer for Verifiable Information",
      "description": "JMDT is an Ethereum Layer 2 blockchain with Zero-Knowledge Proofs, Decentralized Identity, and AVC consensus for privacy, scalability, and tamper-proof data integrity.",
      "isPartOf": { "@id": "https://docs.jmdt.io/#website" },
      "publisher": { "@id": "https://jmdt.io/#organization" },
      "dateModified": "2026-12-15",
      "inLanguage": "en-US"
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://jmdt.io/#software",
      "name": "JMDT — Jupiter Meta Data Token",
      "applicationCategory": "BlockchainApplication",
      "operatingSystem": "Ethereum Layer 2",
      "description": "JMDT is an EVM-compatible Layer 2 network that settles to Ethereum, with Asynchronous Validation Consensus (AVC), the Ordo block builder and Auspex STARK data-integrity proofs.",
      "url": "https://jmdt.io",
      "author": { "@id": "https://jmdt.io/#organization" },
      "dateModified": "2026-12-15",
      "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
      "featureList": [
        "EVM Compatibility (up to Shanghai)",
        "AVC Consensus",
        "Ordo Block Builder",
        "Auspex STARK Data-Integrity Proofs",
        "Settlement on Ethereum",
        "ThebeDB Storage",
        "Decentralized Identifiers (did:jmdt)"
      ]
    }
  ]
}
        `}</script>

        {/* AEO: FAQ Structured Data */}
        <script type="application/ld+json">{`
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is JMDT?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "JMDT (Jupiter Meta Data Token) is the native coin and the name of an EVM-compatible Layer 2 network that settles to Ethereum, operated by Jupiter Meta Labs. Blocks are built by Ordo, finalised by a committee of up to seven JMDN nodes using Asynchronous Validation Consensus (AVC), stored in ThebeDB and proved by Auspex, an in-house STARK prover."
      }
    },
    {
      "@type": "Question",
      "name": "Is JMDT compatible with Ethereum/EVM?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. JMDT runs an EVM with all forks up to Shanghai behind a standard Ethereum JSON-RPC interface, so MetaMask, ethers, viem, Foundry and Hardhat work without changes. Contracts compiled for the shanghai target run unchanged. Cancun features such as transient storage and blob transactions are not available yet."
      }
    },
    {
      "@type": "Question",
      "name": "What is Ordo?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Ordo is Jupiter Meta Labs' block builder for JMDT, formerly called the Orchestrator. It takes pending transactions from the Mempool Routing Engine, forms blocks, obtains a proof of each block from Auspex, submits blocks to JMDN for consensus, and commits ranges of blocks to Ethereum."
      }
    },
    {
      "@type": "Question",
      "name": "How does AVC consensus work?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "For each block a committee of up to seven JMDN nodes is seated. The committee runs two phases, PREPARE and COMMIT, and a phase succeeds when at least two thirds of the committee (rounded up; 5 of 7) have signed. Votes are BLS signatures aggregated into one certificate per block."
      }
    },
    {
      "@type": "Question",
      "name": "What do JMDT's STARK proofs prove?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Auspex proofs are data-integrity proofs: they show that a range of blocks is correctly hash-linked and that each block's hash is computed from its transactions. They do not yet prove signature validity, state transitions or EVM execution. Validity proofs are on the roadmap."
      }
    },
    {
      "@type": "Question",
      "name": "How does JMDT settle to Ethereum?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The JMDTSettlement contract on Ethereum mainnet records committed ranges of JMDT blocks. It accepts a batch when three of four committee attesters sign it. It does not verify the STARK on chain today; on-chain verification is on the roadmap."
      }
    },
    {
      "@type": "Question",
      "name": "How are fees calculated on JMDT?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "JMDT charges a fixed base price of 35 gwei per unit of gas instead of a market base fee. A type-2 transaction pays the lower of maxFeePerGas and 35 gwei plus tip. The fee is the gas limit multiplied by the effective gas price, and unused gas is not refunded."
      }
    },
    {
      "@type": "Question",
      "name": "What is the supply of JMDT?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The supply is fixed at 1,000,000,000 JMDT. The protocol issues no new tokens, and rewards come only from transaction fees."
      }
    },
    {
      "@type": "Question",
      "name": "What is a did:jmdt identifier?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Every JMDT account has a decentralised identifier of the form did:jmdt:<issuer>:<address>, created when the account first receives a transfer. It is a pseudonymous handle bound to a key pair and carries no personal data. Identity verification is performed by applications such as SuperJ."
      }
    },
    {
      "@type": "Question",
      "name": "Is the JMDT network secure against quantum computing?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Auspex proofs rest only on hash functions and the FRI protocol. The signatures used in consensus (BLS on BN256) and by settlement attesters (secp256k1 ECDSA) are not post-quantum today; replacing them with post-quantum signature schemes is on the roadmap, targeted for completion by Q2 2027."
      }
    },
    {
      "@type": "Question",
      "name": "Are staking, governance and the Layer 3 DAG live?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. Staking and slashing are built and opt-in but not enabled yet. On-chain governance is not implemented; the Jupiter Meta Labs Foundation governs the protocol today. The Layer 3 DAG is planned; SuperJ and Hercules run as Layer 3 applications sharing a data lake that is work in progress."
      }
    },
    {
      "@type": "Question",
      "name": "How do I set up the JMDT Testnet in my wallet?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "To add JMDT Testnet to an EVM wallet, use RPC URL https://testnetrpc.jmdt.io and Chain ID 8000800 (Network name: JMDT Testnet, Currency symbol: tJMDT, Block explorer: https://explorer.jmdt.io/testnet). After saving, switch your wallet to the Testnet network. Testnet tokens (tJMDT, 1 trillion pre-mined) are free and carry no value."
      }
    },
    {
      "@type": "Question",
      "name": "Where can I get Testnet JMDT tokens?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Testnet JMDT tokens (tJMDT) are free via the JMDT Faucet at https://faucet.jmdt.io — connect a wallet or paste your address to claim tokens for development and testing."
      }
    },
    {
      "@type": "Question",
      "name": "How do I buy JMDT?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "JMDT is available on Coinstore (JMDT/USDT pair) and trades on PancakeSwap v3 on BNB Chain."
      }
    }
  ]
}
        `}</script>

        {/* AEO: BreadcrumbList */}
        <script type="application/ld+json">{`
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "JMDT Docs",
      "item": "https://docs.jmdt.io"
    }
  ]
}
        `}</script>
      </Head>
      <JmdtHomeNeubrutalismBody />
    </Layout>
  );
}
