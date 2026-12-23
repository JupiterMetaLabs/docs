import React from 'react';
import {PageMetadata} from '@docusaurus/theme-common';
import {useDoc} from '@docusaurus/plugin-content-docs/client';

// One search summary per topic across versions. Historical differences use
// version-specific copy below. Article titles and navigation remain intact.
const summaries = {
  advantages: 'Compare the network’s design choices for identity, data integrity and application development.',
  architecture: 'Explore how Ethereum, the JMDT Layer 2 network and Layer 3 applications fit together.',
  avc: 'Explore the JMDN consensus module, including committee selection, voting and BLS signature aggregation.',
  bft: 'Follow a proposal through Asynchronous Validation Consensus and see how validators reach a quorum.',
  block: 'Review the JMDN block structure and the Go functions used to create, retrieve and process blocks.',
  'block-gRPC': 'Start the block gRPC server, review its service methods and use the example client to request block data.',
  'chain-upgrade-2026': 'Review the October 2026 network upgrade and how to interpret account history across the state migration.',
  changelog: 'Track documentation releases, new guides and changes to network and node references by date.',
  cli: 'Find JMDN command syntax and examples for interacting with a node through the CLI and gRPC server.',
  crdt: 'Explore the replicated data structures inside JMDN and how the CRDT module merges concurrent changes.',
  did: 'Learn how decentralised identifiers relate to JMDT accounts and how applications use them for identity.',
  'did-jmdt-method': 'Check the did:jmdt identifier format, issuer and address fields, and how legacy identifiers are handled.',
  'did-module': 'Explore JMDN’s decentralised identity module, its data structures and examples of identifier lookups.',
  docker: 'Prepare the host, configure a JMDN node and use Docker to start the service and inspect its logs.',
  explorer: 'Review the explorer module’s REST API and WebSocket support for blocks, addresses and transaction history.',
  gETH: 'Find Ethereum-compatible JSON-RPC methods, request parameters and examples for the JMDN gETH module.',
  'get-jmdt': 'Find where to get JMDT and review the network and wallet details to check before transferring tokens.',
  intro: 'Start with the network architecture, node software and developer resources for building on JMDT.',
  'jmdt-node': 'Review the JMDT decentralised node, its main components and how they work together to process blocks.',
  logging: 'Configure structured logging in JMDN and review how node services record events and diagnostic messages.',
  'migration-v1-to-v2': 'Review the historical v1 to v2 changes, the end of legacy node support and the path to current v3 guidance.',
  'migration-v2-to-v3': 'Plan a v2 to v3 JMDN migration, prepare ThebeDB and check node synchronisation before switching traffic.',
  'node-selection': 'See how JMDT selects a validator committee for a block and how its members participate in consensus.',
  ordo: 'Follow how Ordo builds a block from pending transactions and hands the proposal to nodes for validation.',
  roadmap: 'Review the network development timeline, including milestones for identity, infrastructure and applications.',
  'running-a-node': 'Review host requirements, install JMDN and check that your node connects to peers and synchronises.',
  sequencer: 'Explore how the JMDN sequencer module coordinates committee selection and vote collection for consensus.',
  settlement: 'Learn what JMDT commits to Ethereum, how attesters sign commitments and what the settlement contract checks.',
  'smart-contract': 'Explore Solidity compilation, EVM execution, ABI encoding and gas estimation in JMDN’s smart contract module.',
  tokenomics: 'Review JMDT supply, allocation, vesting and how the native coin is used for network transactions.',
  'transaction-lifecycle': 'Trace a transaction from submission through block construction, committee validation and finalisation.',
  'use-cases': 'Explore JMDT applications for user participation, decentralised identity and verification of shared data.',
  zk: 'Learn what Auspex STARK proofs establish about JMDT block data and where Ethereum settlement fits in.',
};

for (const network of ['mainnet', 'testnet']) {
  const name = network === 'mainnet' ? 'Mainnet' : 'Testnet';
  const prefix = network + '/' + network + '-';
  summaries[prefix + 'overview'] = `Find JMDT ${name} network settings, its chain ID and links to the node installation and connection guides.`;
  summaries[prefix + 'prerequisites'] = `Check hardware, software and network requirements before installing a JMDN node on JMDT ${name}.`;
  summaries[prefix + 'install'] = `Install JMDN for JMDT ${name}, prepare the node configuration and check the network settings before startup.`;
  summaries[prefix + 'connect'] = `Start your JMDT ${name} node, inspect its logs and verify peer connectivity and synchronisation progress.`;
}

const legacy = {
  '1.x': {
    intro: 'Read the original Jupiter Meta network introduction and the notice about the end of legacy node support.',
    tokenomics: 'Review the original JMDT token model and how the early network design described utility and incentives.',
    'use-cases': 'Review the original SuperJ onboarding, reward redemption and enterprise identity verification examples.',
    roadmap: 'Explore the original development phases for zero-knowledge proofs, identity and network infrastructure.',
  },
  '2.0': {
    advantages: 'Compare the archived JMDT network design with other scaling systems, including privacy and enterprise features.',
    'node-selection': 'Review the historical committee selection process and the role of buddy nodes in validating proposals.',
    zk: 'Review the v2 description of Auspex, STARK proofs, circuit types and the Ethereum commitment process.',
  },
};

const shortTitles = {
  avc: 'AVC Consensus Module',
  bft: 'How AVC Consensus Works',
  'chain-upgrade-2026': 'October 2026 State Migration',
  'migration-v2-to-v3': 'JMDN Migration from v2 to v3',
  intro: 'Network Overview',
};

export default function DocItemMetadata() {
  const {metadata, frontMatter, assets} = useDoc();
  const {version, id} = metadata;
  const preview = version === 'current';
  const archive = version === '1.x' || version === '2.0';
  const edition = preview ? 'Next' : 'v' + version.replace(/\.0\.0$/, '');
  const label = archive ? 'Archive' : preview ? 'Preview' : 'Docs';
  const title = (shortTitles[id] || metadata.title) + ' | JMDT ' + edition + ' ' + label;
  const summary = legacy[version]?.[id] || summaries[id] || metadata.description;
  const description = `JMDT ${edition} ${label.toLowerCase()}. ${summary}`;
  return (
    <PageMetadata description={description} keywords={frontMatter.keywords}
      image={assets.image ?? frontMatter.image}>
      <title>{title}</title>
      <meta property="og:title" content={title} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      {preview && <meta name="robots" content="noindex, follow" />}
    </PageMetadata>
  );
}
