import { useState } from "react";
import "./agentplace-recognition.css";
const root = "/credentials/agentplace/";
export default function AgentplaceRecognition() {
 const [letter, setLetter] = useState(false);
 return <section className="agentplace-recognition" id="agentplace-recognition" aria-labelledby="agentplace-heading">
  <div className="recognition-atmosphere" aria-hidden="true"><i/><i/><span>72</span></div>
  <header className="recognition-masthead"><span>FIELD NOTES / 001</span><span>AGENTPLACE · AGENT GAMES 2026</span><span>BUILT & SHIPPED</span></header>
  <div className="recognition-stage">
   <div className="recognition-story"><p className="agentplace-kicker">FROM IDEA TO PUBLIC PRODUCT</p><h2 id="agentplace-heading">Seventy-two<br/>hours.<br/><em>One real agent.</em></h2><p className="recognition-deck">Mia, an AI concierge built for AMMA Aesthetics. Public business information. A working product. A recommendation from the CEO.</p><a className="recognition-action" href={root+'Agent_Games_Recommendation_AG-MS-084_Amy_Villa.pdf'} target="_blank" rel="noreferrer">READ THE RECOMMENDATION <span>↗</span></a></div>
   <div className="recognition-exhibit"><div className="recognition-document-label"><span>THE ORIGINAL / AG-MS-084</span><span>DEC 10, 2026</span></div><a className="recognition-certificate" href={root+'Agent_Games_Certificate_AG-MS-084_Amy_Villa.pdf'} target="_blank" rel="noreferrer"><img src={root+'certificate-preview.png'} alt="Agentplace certificate of completion for Amy Villa, Mia — AMMA Aesthetics, Agent Games Main Street Edition" loading="lazy"/><span>OPEN ORIGINAL CERTIFICATE ↗</span></a><p className="recognition-caption">72-hour hackathon · Medspa track · December 4–7, 2026</p></div>
  </div>
  <footer className="recognition-endorsement"><p className="agentplace-kicker">THE JUDGE’S PERSPECTIVE</p><blockquote>“Focus, sound judgment about scope, and the ability to turn a real customer problem into something people can actually use.”</blockquote><div className="recognition-signoff"><p><strong>Uladzislau Yanchanka</strong><span>CEO, Agentplace · Judge, Agent Games</span></p><button onClick={()=>setLetter(!letter)} aria-expanded={letter} aria-controls="recognition-context">{letter?'CLOSE PROJECT NOTES −':'EXPLORE PROJECT NOTES +'}</button></div>{letter&&<div id="recognition-context" className="recognition-context">Mia compares AMMA Aesthetics’ published menu with other Florida clinics, using real public business information and clearly identified test data. Agentplace confirmed that the publicly deployed agent met every submission requirement and recommended Amy for roles involving AI agents, automation, and product building. <a href={root+'Agent_Games_Recommendation_AG-MS-084_Amy_Villa.pdf'}>Read the full original letter ↗</a></div>}</footer>
 </section>;
}
