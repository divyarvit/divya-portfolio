export function SystemMap() {
  return (
    <div className="system-map" role="group" aria-label="A connected map of AI, data, systems, and product work">
      <div className="map-glow" />
      <svg className="map-routes" viewBox="0 0 520 520" aria-hidden="true">
        <circle className="map-orbit map-orbit--outer" cx="260" cy="260" r="205" />
        <circle className="map-orbit map-orbit--inner" cx="260" cy="260" r="145" />
        <path className="route route--one" d="M260 260 120 152" />
        <path className="route route--two" d="M260 260 410 145" />
        <path className="route route--three" d="M260 260 410 376" />
        <path className="route route--four" d="M260 260 111 372" />
        <circle className="route-dot" cx="120" cy="152" r="5" />
        <circle className="route-dot route-dot--blue" cx="410" cy="145" r="5" />
        <circle className="route-dot route-dot--coral" cx="410" cy="376" r="5" />
        <circle className="route-dot" cx="111" cy="372" r="5" />
      </svg>
      <div className="map-core">
        <span className="map-core__ring" />
        <span className="map-core__initials">R</span>
        <span className="map-core__caption">BUILD WITH INTENT</span>
      </div>
      <a className="map-node map-node--ai" href="#projects"><span className="map-node__symbol">✳</span><span>AI</span></a>
      <a className="map-node map-node--data" href="#projects"><span className="map-node__symbol">⌁</span><span>DATA</span></a>
      <a className="map-node map-node--systems" href="#projects"><span className="map-node__symbol">◫</span><span>SYSTEMS</span></a>
      <a className="map-node map-node--product" href="#projects"><span className="map-node__symbol">↗</span><span>PRODUCT</span></a>
      <div className="map-coordinate map-coordinate--top">VIT · SOFTWARE ENGINEERING</div>
      <div className="map-coordinate map-coordinate--bottom">11 REPOS · CONNECTED DISCIPLINES</div>
    </div>
  );
}

