import type { ProjectVisual } from "../data";

interface VisualSketchProps {
  kind: ProjectVisual;
}

export function VisualSketch({ kind }: VisualSketchProps) {
  if (kind === "agent") {
    return (
      <div className="sketch sketch--agent" aria-hidden="true">
        <div className="sketch-window">
          <div className="sketch-window__top">
            <span className="window-dots"><i /><i /><i /></span>
            <span className="micro-label">INSIGHT / 001</span>
            <span className="live-mark"><i /> READY</span>
          </div>
          <div className="query-line"><span>↳</span> Which products need attention?</div>
          <div className="answer-line">Revenue is steady; ad efficiency varies by product.</div>
          <div className="chart-area">
            <div className="chart-y"><span>HIGH</span><span>LOW</span></div>
            <div className="chart-grid">
              <i style={{ height: "44%" }} /><i style={{ height: "71%" }} />
              <i style={{ height: "56%" }} /><i style={{ height: "88%" }} />
              <i style={{ height: "63%" }} /><i style={{ height: "78%" }} />
              <i style={{ height: "51%" }} />
            </div>
          </div>
          <div className="sketch-foot"><span>QUERY → DATA → INSIGHT</span><span>GEMINI / SQL</span></div>
        </div>
        <span className="sketch-orbit sketch-orbit--one" />
        <span className="sketch-orbit sketch-orbit--two" />
      </div>
    );
  }

  if (kind === "model") {
    return (
      <div className="sketch sketch--model" aria-hidden="true">
        <div className="model-card">
          <div className="model-card__top"><span className="micro-label">CHURN / MODEL SIGNAL</span><span className="model-score">SHAP</span></div>
          <div className="model-readout"><strong>Risk factors</strong><span>explainable output</span></div>
          <div className="factor-row"><span>Contract type</span><i className="factor-track"><b style={{ width: "82%" }} /></i><em>+</em></div>
          <div className="factor-row"><span>Tenure</span><i className="factor-track"><b className="factor-track__blue" style={{ width: "68%" }} /></i><em>−</em></div>
          <div className="factor-row"><span>Monthly charges</span><i className="factor-track"><b className="factor-track__coral" style={{ width: "51%" }} /></i><em>+</em></div>
          <div className="model-footer"><span className="model-pulse" /> MODEL EXPLANATION</div>
        </div>
        <div className="model-ring"><span>ML<br />FLOW</span></div>
      </div>
    );
  }

  if (kind === "board") {
    return (
      <div className="sketch sketch--board" aria-hidden="true">
        <div className="board-top"><span className="micro-label">SPRINT BOARD</span><span className="board-avatar">D</span></div>
        <div className="kanban">
          <div className="kanban-column">
            <span className="kanban-heading"><i className="kanban-dot kanban-dot--violet" /> TO DO <b>2</b></span>
            <div className="task-card"><span className="task-card__tag">PLATFORM</span><strong>Design task workflow</strong><small>DIVYA · 2H</small></div>
            <div className="task-card task-card--muted"><span className="task-card__tag">AI ASSIST</span><strong>Break down sprint goal</strong><small>AI SUGGESTION</small></div>
          </div>
          <div className="kanban-column">
            <span className="kanban-heading"><i className="kanban-dot kanban-dot--mint" /> IN PROGRESS <b>1</b></span>
            <div className="task-card task-card--active"><span className="task-card__tag">REAL-TIME</span><strong>Connect team updates</strong><small>LIVE SYNC</small></div>
          </div>
        </div>
        <div className="board-bottom"><span>4 ROLES</span><span>LIVE COLLABORATION</span><span>AI TASK BREAKDOWN</span></div>
      </div>
    );
  }

  return (
    <div className="sketch sketch--portal" aria-hidden="true">
      <div className="portal-sidebar"><span className="portal-mark">H</span><i /><i /><i /><i /></div>
      <div className="portal-main">
        <div className="portal-top"><span className="micro-label">SERVICE DESK / OVERVIEW</span><span className="portal-chip">ALL BLOCKS</span></div>
        <div className="portal-stat-row"><span><b>12</b><small>OPEN</small></span><span><b>08</b><small>ASSIGNED</small></span><span><b>27</b><small>RESOLVED</small></span></div>
        <div className="ticket-list">
          <div><i className="ticket-dot ticket-dot--urgent" /><span>Water supply issue</span><small>BLOCK B</small><b>HIGH</b></div>
          <div><i className="ticket-dot ticket-dot--normal" /><span>Room light repair</span><small>BLOCK D</small><b>MED</b></div>
          <div><i className="ticket-dot ticket-dot--done" /><span>Wi-Fi connection</span><small>BLOCK A</small><b>DONE</b></div>
        </div>
      </div>
    </div>
  );
}

