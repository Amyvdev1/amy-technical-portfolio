import "./agentplace-recognition.css";

const root = "/credentials/agentplace/";

export default function AgentplaceRecognition() {
  return (
    <section className="agentplace-recognition" id="agentplace-recognition" aria-labelledby="agentplace-heading">
      <div className="agentplace-recognition-intro">
        <p className="agentplace-kicker">RECOGNIZED AI PRODUCT DELIVERY / DECEMBER 2026</p>
        <h2 id="agentplace-heading">A real business problem.<br /><em>A shipped AI agent.</em></h2>
        <p>In 72 hours, I built and publicly deployed <strong>Mia · AMMA Aesthetics</strong> for Agent Games: Main Street Edition. The Medspa-track AI concierge compares the business’s published menu with other Florida clinics, using public information and clearly identified test data.</p>
        <p>Agentplace’s CEO and judge confirmed that Mia met every submission requirement and recommended me for roles involving AI agents, automation, and product building.</p>
        <div className="agentplace-facts"><span>72-hour build</span><span>Public deployment</span><span>CEO recommendation</span></div>
      </div>
      <div className="agentplace-proof-panel">
        <blockquote>“Shipping a complete, public product in 72 hours takes focus, sound judgment about scope, and the ability to turn a real customer problem into something people can actually use. Amy demonstrated all three.”</blockquote>
        <p className="agentplace-attribution">Uladzislau Yanchanka<br /><span>CEO, Agentplace · Judge, Agent Games</span></p>
        <div className="agentplace-documents">
          <a href={root + "Agent_Games_Certificate_AG-MS-084_Amy_Villa.pdf"} target="_blank" rel="noreferrer"><span>01 / CERTIFICATE</span><strong>View completion certificate ↗</strong><small>Original issuer PDF</small></a>
          <a href={root + "Agent_Games_Recommendation_AG-MS-084_Amy_Villa.pdf"} target="_blank" rel="noreferrer"><span>02 / RECOMMENDATION</span><strong>Read the CEO’s letter ↗</strong><small>Original signed recommendation</small></a>
        </div>
        <p className="agentplace-reference">Issued December 10, 2026 · Reference AG-MS-084<br />Agent Games: Main Street Edition · December 4–7, 2026</p>
      </div>
    </section>
  );
}
