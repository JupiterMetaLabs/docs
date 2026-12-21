import React from 'react';
import NavbarContent from '@theme-original/Navbar/Content';

export default function Content() {
  return <>
    <NavbarContent />
    <button type="button" className="guide-search" onClick={() => window.dispatchEvent(new Event('jmdt:open-search'))}>
      Search docs
    </button>
  </>;
}
