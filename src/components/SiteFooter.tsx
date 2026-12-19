export function SiteFooter() {
  return (
    <footer className="site-footer section-shell">
      <a className="brand" href="#top">
        <span className="brand-mark">D<span>.</span></span>
        <span className="brand-name">DIVYA AMMULU</span>
      </a>
      <span>DESIGNED TO CONNECT THE DOTS · © {new Date().getFullYear()}</span>
      <a className="back-top" href="#top">BACK TO TOP ↑</a>
    </footer>
  );
}

