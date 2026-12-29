/**
 * Sidebar configuration for Docusaurus documentation.
 */

module.exports = {
  docs: [
    {
      type: 'category',
      label: 'Getting Started',
      collapsed: false,
      items: [
        'intro',
        'architecture',
        'advantages',
        'get-jmdt',
      ],
    },
    {
      type: 'category',
      label: 'Core Components',
      collapsed: false,
      items: [
        'transaction-lifecycle',
        'bft',
        'node-selection',
        'ordo',
        'zk',
        'settlement',
        'did',
        'did-jmdt-method',
        'did-sdk',
        'tokenomics',
        {
          type: 'category',
          label: 'JMDT Decentralized Node',
          collapsed: true,
          items: [
            'jmdt-node',
            'running-a-node',
            'docker',
            'avc',
            'sequencer',
            'block',
            'block-gRPC',
            'smart-contract',
            'gETH',
            'crdt',
            'did-module',
            'logging',
            'cli',
            'explorer',
          ],
        },
      ]
    },
    {
      type: 'category',
      label: 'Development & Roadmap',
      collapsed: false,
      items: [
        'roadmap',
        'chain-upgrade-2026',
        'migration-v1-to-v2',
        'migration-v2-to-v3',
        'changelog',
      ],
    },
    {
      type: 'category',
      label: 'Mainnet',
      collapsed: false,
      items: [
        'mainnet/mainnet-overview',
        'mainnet/mainnet-prerequisites',
        'mainnet/mainnet-install',
        'mainnet/mainnet-connect',
      ],
    },
    {
      type: 'category',
      label: 'Testnet',
      collapsed: false,
      items: [
        'testnet/testnet-overview',
        'testnet/testnet-prerequisites',
        'testnet/testnet-install',
        'testnet/testnet-connect',
      ],
    },
    {
      type: 'category',
      label: 'Applications',
      collapsed: false,
      items: [
        'use-cases',
      ],
    },
  ],
}