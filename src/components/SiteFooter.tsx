export function SiteFooter() {
  return (
    <footer className="site-footer section-shell">
      <a className="brand" href="#top">
        <span className="brand-mark">R<span>.</span></span>
        <span className="brand-name">R. DIVYA</span>
      </a>
      <span>DESIGNED TO CONNECT THE DOTS · © {new Date().getFullYear()}</span>
      <a className="back-top" href="#top">BACK TO TOP ↑</a>
    </footer>
  );
}

