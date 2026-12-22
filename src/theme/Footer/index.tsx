import React from 'react';
import './network-footer.css';
const groups = [
  ['Network', [
    ['JMDT', 'https://jmdt.io/'], ['Explorer', 'https://explorer.jmdt.io/'],
    ['Token', 'https://jmdt.io/bnb'], ['Status', 'https://explorer.jmdt.io/status'],
    ['Coinstore', 'https://www.coinstore.com/spot/JMDTUSDT']
  ]],
  ['Developers', [
    ['Documentation', 'https://docs.jmdt.io/docs/intro'], ['Run a node', 'https://docs.jmdt.io/docs/running-a-node'],
    ['Testnet faucet', 'https://faucet.jmdt.io/'], ['GitHub', 'https://github.com/JupiterMetaLabs'],
    ['Brand kit', 'https://jmdt.io/brand-kit']
  ]],
  ['Community', [
    ['Reddit', 'https://www.reddit.com/r/jmdtblockchain/'], ['X', 'https://x.com/jmdtblockchain'],
    ['Telegram', 'https://t.me/jmdtblockchain'], ['LinkedIn', 'https://www.linkedin.com/company/jmdt-blockchain'],
    ['Farcaster', 'https://farcaster.xyz/jmdt'], ['Discord', 'https://discord.gg/ntNU3Qed']
  ]]
] as const;

export default function Footer() {
  return <footer className="jmdt-foot">
    <div>
      <section>
        <a href="https://jmdt.io/"><img src="/icons/jmdt_logo.svg" alt="JMDT home" /></a>
        <a href="https://jmdt.io/#blogs">Insights ↗</a>
      </section>
      {groups.map(([name, links]) => <section key={name}>
        <strong>{name}</strong>
        {links.map(([label, url]) => <a key={label} href={url}>{label}</a>)}
      </section>)}
    </div>
    <div className="foot-base">
      <small>© {new Date().getFullYear()} Jupiter Meta Labs</small>

    </div>
  </footer>;
}
