import "./recruiter-proof-layout.css";
import ReviewPaths from "@/components/ReviewPaths";
import FibreSignal from "@/components/FibreSignal";
import CandidateSnapshot from "@/components/CandidateSnapshot";
import {
  decisionSystems,
  flagshipProjects,
  liveReviewTopics,
  publicProjectEvidence,
  type PublicProjectEvidence,
} from "@/lib/productEvidence";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  ChevronRight,
  Code2,
  ExternalLink,
  FileCheck2,
  Github,
  ShieldCheck,
  TerminalSquare,
} from "lucide-react";
import { Link } from "wouter";

function ProofCard({ card }: { card: PublicProjectEvidence }) {
  const CaseLink = card.caseStudyPath ? "a" : Link;
  return (
    <article className="recruiter-proof-card" id={card.slug}>
      <div className="proof-card-top">
        <span>PROOF / {card.index}</span>
        <i />
        <span>{card.type}</span>
      </div>
      <div className="proof-card-head">
        <div className="proof-card-index">{card.index}</div>
        <div>
          <h2>{card.name}</h2>
          <p>{card.stack}</p>
        </div>
      </div>
      <p className="proof-card-detail">{card.detail}</p>
      <ul>
        {card.signals.map(signal => (
          <li key={signal}>
            <Check size={14} /> {signal}
          </li>
        ))}
      </ul>
      <a
        href={card.source}
        target="_blank"
        rel="noreferrer"
        className="proof-card-link"
      >
        {card.action} <ExternalLink size={15} />
      </a>
      <CaseLink href={card.caseStudyPath ?? `/projects/${card.slug}`} className="proof-card-link">
        Explore the case study <ArrowUpRight size={15} />
      </CaseLink>
    </article>
  );
}

export default function RecruiterProof() {
  return (
    <div className="recruiter-proof-page">
      <header className="proof-page-header">
        <Link href="/" className="proof-back">
          <ArrowLeft size={16} /> Portfolio home
        </Link>
        <span>AMY VILLA / AI AUTOMATION & TECHNICAL SOLUTIONS</span>
        <a href="mailto:amyv.dev@gmail.com">
          Contact <ArrowUpRight size={14} />
        </a>
      </header>

      <main>
        <section className="proof-hero">
          <FibreSignal variant="proof" />
          <div className="proof-orbit proof-orbit-one" aria-hidden="true" />
          <div className="proof-orbit proof-orbit-two" aria-hidden="true" />
          <div className="proof-hero-copy">
            <p className="proof-eyebrow">
              <i /> RECRUITER FAST PATH
            </p>
            <h1>
              Engineering evidence before
              <br />
              <em>assumptions.</em>
            </h1>
            <p className="proof-intro">
              A concise path through API-driven automation, developer-facing
              systems, and product engineering. Start with the code, inspect how
              state and failure behavior are communicated, then use a technical
              conversation to test implementation judgment and tradeoffs.
            </p>
            <div className="proof-hero-actions">
              <a href="#samples">
                Review engineering evidence <ChevronRight size={16} />
              </a>
              <a
                href="https://github.com/Amyvdev1"
                target="_blank"
                rel="noreferrer"
              >
                <Github size={16} /> Explore GitHub
              </a>
            </div>
          </div>
          <CandidateSnapshot />
        </section>

        <ReviewPaths />

        <section className="proof-context">
          <p className="proof-eyebrow">
            <i /> AI AUTOMATION & TECHNICAL SOLUTIONS
          </p>
          <div>
            <h2>
              Build the workflow.
              <br />
              Make the system <em>explain itself.</em>
            </h2>
            <p>
              My strongest public work sits where automation meets system
              behavior: typed API boundaries, explicit state, useful failure
              feedback, human review points, accessible recovery paths, and
              verification that keeps implementation choices inspectable.
            </p>
          </div>
          <div className="proof-context-note">
            <ShieldCheck size={19} />
            <p>
              <b>Evidence over labels.</b> The repositories below are
              self-directed code samples with source, setup instructions, tests,
              and explicit implementation boundaries. They show how I build and
              reason; they do not claim production scale or customer outcomes
              that are not documented.
            </p>
          </div>
        </section>

        <section id="signalos" className="proof-samples">
          <div className="proof-section-heading"><p className="proof-eyebrow"><i /> FLAGSHIP / SIGNALOS</p><h2>One journey.<br /><em>Connected evidence.</em></h2><p>{flagshipProjects[0].detail} Inspect the MVP, its tests and its roadmap.</p></div>
          <div className="proof-card-grid" style={{gridTemplateColumns: "minmax(0,1fr)"}}>{flagshipProjects.map(card => <ProofCard key={card.slug} card={card} />)}</div>
        </section>

        <section id="samples" className="proof-samples">
          <div className="proof-section-heading">
            <p className="proof-eyebrow">
              <i /> INSPECTABLE TECHNICAL SYSTEMS
            </p>
            <h2>
              Start where the
              <br />
              <em>signal is strongest.</em>
            </h2>
            <p>
              ForgeFlow is the fastest route into my AI automation thinking:
              typed requests, persisted execution state, visible fallback
              behavior, human review, tests, and CI. ClearRoute goes deeper on
              API contracts; AccessPath focuses on recovery and accessible
              product feedback. The Developer Experience &amp; Agent Tools
              collection adds API quality analysis, tool-call validation,
              onboarding recovery, webhook simulation, and documentation
              feedback triage.
            </p>
          </div>
          <div className="proof-card-grid">
            {publicProjectEvidence
              .filter(
                card =>
                  ![...decisionSystems, ...flagshipProjects].some(project => project.slug === card.slug)
              )
              .map(card => (
                <ProofCard key={card.name} card={card} />
              ))}
          </div>
        </section>

        <section id="decision-systems" className="proof-samples">
          <div className="proof-section-heading">
            <p className="proof-eyebrow">
              <i /> AI ECONOMICS &amp; DECISION SYSTEMS
            </p>
            <h2>
              Make the decision.
              <br />
              <em>Show the evidence.</em>
            </h2>
            <p>
              Five interactive local systems explore agent economics, permission
              boundaries, research provenance, automation value, and developer
              onboarding. Inspect the dashboards, reproduce the scenarios, and
              follow each conclusion back to its inputs. Estimates and synthetic
              results remain explicitly labelled.
            </p>
          </div>
          <div className="proof-card-grid">
            {decisionSystems.map(card => (
              <ProofCard key={card.slug} card={card} />
            ))}
          </div>
        </section>

        <section className="proof-live">
          <div className="proof-live-mark" aria-hidden="true">
            <TerminalSquare size={28} />
            <span>
              LIVE
              <br />
              SCREEN
            </span>
          </div>
          <div>
            <p className="proof-eyebrow">
              <i /> TECHNICAL CONVERSATION
            </p>
            <h2>
              What I can
              <br />
              <em>walk through live.</em>
            </h2>
            <p>
              A useful technical screen should reveal how someone reasons about
              implementation, failure, and system state—not just what tools
              appear on a resume. These are concrete review paths through the
              public code.
            </p>
          </div>
          <div className="proof-live-grid">
            {liveReviewTopics.map(topic => (
              <article key={topic.label}>
                <span>{topic.label}</span>
                <h3>{topic.title}</h3>
                <p>{topic.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="proof-boundary">
          <div>
            <p className="proof-eyebrow">
              <i /> ENGINEERING BOUNDARY
            </p>
            <h2>
              What ships in the sample.
              <br />
              <em>What I would harden next.</em>
            </h2>
          </div>
          <div className="proof-boundary-columns">
            <article>
              <Code2 size={19} />
              <h3>Implemented and reviewable</h3>
              <p>
                Responsive React/TypeScript interfaces; FastAPI and REST
                foundations; structured validation; local persistence; explicit
                workflow state; optional provider execution with a deterministic
                fallback; Docker; focused tests; and GitHub Actions CI.
              </p>
            </article>
            <article>
              <FileCheck2 size={19} />
              <h3>Production hardening, not portfolio claims</h3>
              <p>
                Real identity and authorization, durable multi-user storage,
                migrations, secrets, idempotency, retries, queues, rate limits,
                logs/metrics/traces, cloud delivery, and operational monitoring
                are production concerns I would design for based on system
                requirements rather than claim without evidence.
              </p>
            </article>
          </div>
        </section>

        <section className="proof-cta">
          <p className="proof-eyebrow">
            <i /> READY FOR REVIEW
          </p>
          <h2>
            Open the code.
            <br />
            <em>Ask the hard questions.</em>
          </h2>
          <p>
            I am looking for AI automation and technical-solutions work where
            API behavior, developer experience, clear failure states, and
            careful interface craft all matter. The public samples are built to
            make that conversation concrete.
          </p>
          <div>
            <a
              href="https://github.com/Amyvdev1/forgeflow-ai-automation"
              target="_blank"
              rel="noreferrer"
            >
              Start with ForgeFlow <ArrowUpRight size={17} />
            </a>
            <a href="mailto:amyv.dev@gmail.com">
              amyv.dev@gmail.com <ArrowUpRight size={17} />
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}
