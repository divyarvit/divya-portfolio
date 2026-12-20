import { useState, type FormEvent } from "react";
import { ArrowIcon } from "./ArrowIcon";

interface ChatGuideProps {
  projectCount: number;
}

interface Message {
  id: number;
  from: "guide" | "visitor";
  text: string;
}

const quickQuestions = ["Projects", "Skills", "Experience", "Contact"];

function answerFor(question: string, projectCount: number) {
  const query = question.toLowerCase();
  if (query.includes("project") || query.includes("work") || query.includes("build")) {
    return `There are ${projectCount} GitHub projects. Start with MediSense Pro, E-commerce AI Agent, or TaskFlow Enterprise, then open the project archive for the rest.`;
  }
  if (query.includes("skill") || query.includes("stack") || query.includes("tech")) {
    return "The toolkit is grouped into software engineering and full-stack development, data analytics and AI, computer science foundations, SRE and cloud platforms, and consulting and project delivery. Open a skill card for a short field note.";
  }
  if (query.includes("experience") || query.includes("education") || query.includes("study")) {
    return "R. Divya completed VIT’s Integrated Dual Degree in B.Tech + M.Tech Software Engineering (2021–2026, CGPA 8.31/10) and is an SRE & DevOps Intern at CBRE. The page also lists the Deloitte Data Analytics Job Simulation through Forage.";
  }
  if (query.includes("contact") || query.includes("email") || query.includes("reach")) {
    return "Use the Contact section to email R. Divya or open GitHub and LinkedIn.";
  }
  return "I can point you to projects, skills, experience, or contact details. Try one of those topics.";
}

export function ChatGuide({ projectCount }: ChatGuideProps) {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    { id: 0, from: "guide", text: "Hey! Want a quick tour? Ask about projects, skills, experience, or contact." },
  ]);

  function sendQuestion(question: string) {
    const text = question.trim();
    if (!text) return;
    setMessages((current) => [
      ...current,
      { id: current.length, from: "visitor", text },
      { id: current.length + 1, from: "guide", text: answerFor(text, projectCount) },
    ]);
    setDraft("");
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    sendQuestion(draft);
  }

  return (
    <aside className="chat-guide">
      <div className="chat-guide__panel" id="portfolio-chat-panel" role="dialog" aria-label="Portfolio guide" hidden={!open}>
        <div className="chat-guide__header">
          <span className="chat-guide__avatar">R<span>✳</span></span>
          <div><strong>Portfolio guide</strong><small><i /> QUICK ANSWERS</small></div>
          <button className="chat-guide__close" type="button" aria-label="Close portfolio guide" onClick={() => setOpen(false)}>×</button>
        </div>
        <div className="chat-guide__messages" aria-live="polite">
          {messages.map((message) => <p className={"chat-message chat-message--" + message.from} key={message.id}>{message.text}</p>)}
        </div>
        <div className="chat-guide__quick-asks">
          {quickQuestions.map((question) => <button type="button" key={question} onClick={() => sendQuestion(question)}>{question}</button>)}
        </div>
        <form className="chat-guide__form" onSubmit={onSubmit}>
          <label className="visually-hidden" htmlFor="portfolio-question">Ask the portfolio guide</label>
          <input id="portfolio-question" value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Ask a quick question…" />
          <button type="submit" aria-label="Send question"><ArrowIcon /></button>
        </form>
        <span className="chat-guide__note">GUIDED ANSWERS · NO LIVE AI CONNECTION</span>
      </div>
      <button
        className={open ? "chat-guide__launcher is-open" : "chat-guide__launcher"}
        type="button"
        aria-expanded={open}
        aria-controls="portfolio-chat-panel"
        onClick={() => setOpen(!open)}
      >
        <span className="chat-guide__launcher-icon">{open ? "×" : "✳"}</span>
        <span>{open ? "Close" : "Quick chat"}</span>
        {!open && <i aria-hidden="true" />}
        {!open && <ArrowIcon />}
      </button>
    </aside>
  );
}

