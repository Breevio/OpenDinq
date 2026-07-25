import type { CSSProperties } from "react";
import Link from "next/link";
import {
  GitBranch,
  Search,
  Link2,
  ShieldCheck,
  CheckCheck,
  Layers,
  ArrowRight,
  Check,
} from "lucide-react";

export default function HomePage() {
  return (
    <div className="landing">
      <header className="landing-nav">
        <div className="landing-container landing-nav-inner">
          <Link className="landing-brand" href="/" aria-label="OpenDinq home">
            <img src="/opendinq-logo-web.png" alt="OpenDinq" />
          </Link>
          <nav className="landing-nav-links" aria-label="Primary">
            <a href="#how">How it works</a>
            <a href="#evidence">Evidence</a>
            <a href="#product">Product</a>
          </nav>
          <div className="landing-nav-cta">
            <Link className="btn btn-primary btn-sm" href="/discover">
              Open the app <ArrowRight className="ui-icon" />
            </Link>
          </div>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="landing-container landing-hero" aria-labelledby="hero-title">
          <div className="landing-hero-copy reveal" style={{ "--i": 0 } as CSSProperties}>
            <p className="landing-kicker">Evidence-backed people discovery</p>
            <h1 id="hero-title" className="landing-title">
              Know exactly who you&rsquo;re looking at.
            </h1>
            <p className="landing-lead">
              OpenDinq turns public GitHub and web signals into reviewable, evidence-backed
              profiles and cards &mdash; so every claim about a person links back to its source.
            </p>
            <div className="landing-actions">
              <Link className="btn btn-primary" href="/import">
                <GitBranch className="ui-icon" /> Import a GitHub profile
              </Link>
              <Link className="btn btn-ghost" href="/discover">
                Explore Discover <ArrowRight className="ui-icon" />
              </Link>
            </div>
            <p className="landing-note">
              <ShieldCheck className="ui-icon" /> Local-first and unauthenticated &mdash; no account, no tracking.
            </p>
          </div>

          <div className="reveal" style={{ "--i": 1 } as CSSProperties}>
            <p className="landing-window-tag">
              <span className="landing-window-tag-dot" aria-hidden="true" /> Example profile
            </p>
            <div
              className="landing-window"
              role="img"
              aria-label="Example of an OpenDinq profile card with linked evidence"
            >
              <div className="landing-window-bar">
                <span className="landing-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </span>
                <span className="landing-url">
                  <Link2 className="ui-icon" /> opendinq.local/u/ada
                </span>
              </div>
              <div className="landing-window-body">
                <div className="mock-hero">
                  <div className="mock-avatar" aria-hidden="true">A</div>
                  <div>
                    <p className="mock-name">Ada Lovelace</p>
                    <p className="mock-handle">@ada &middot; verified public profile</p>
                  </div>
                </div>
                <div className="mock-card">
                  <p className="mock-eyebrow">Summary</p>
                  <h3>Systems thinker on computation</h3>
                  <p>
                    Recognized for foundational work connecting mathematics to programmable
                    computation, with cited public artifacts.
                  </p>
                  <div className="mock-skills">
                    <span>Algorithms</span>
                    <span>Mathematics</span>
                    <span>Modeling</span>
                  </div>
                </div>
                <div className="mock-card">
                  <p className="mock-eyebrow">Evidence</p>
                  <div className="mock-evidence">
                    <span>
                      <Link2 className="ui-icon" /> github.com/ada
                    </span>
                    <span>
                      <Link2 className="ui-icon" /> openalex.org
                    </span>
                    <span>
                      <Link2 className="ui-icon" /> 3 citations
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <p className="landing-window-caption">
              This is what a finished profile looks like &mdash; every claim links back to its
              source, so you can check it yourself.
            </p>
          </div>
        </section>

        {/* Statement */}
        <section className="landing-container landing-statement" aria-labelledby="statement-title">
          <p className="landing-kicker reveal" style={{ "--i": 0 } as CSSProperties}>Why OpenDinq</p>
          <h2 id="statement-title" className="landing-statement-lead reveal" style={{ "--i": 1 } as CSSProperties}>
            People discovery should be <em>verifiable</em>, not a guess.
          </h2>
          <p className="landing-statement-body reveal" style={{ "--i": 2 } as CSSProperties}>
            Most people-search stops at a name and a score. OpenDinq starts from public sources,
            builds deterministic profile cards, and keeps the receipts &mdash; every statement is
            backed by a link you can open and check yourself.
          </p>
        </section>

        {/* How it works */}
        <section id="how" className="landing-container landing-section" aria-labelledby="how-title">
          <div className="landing-section-head reveal">
            <p className="landing-kicker">How it works</p>
            <h2 id="how-title">From a handle to a reviewed profile.</h2>
            <p>Three deliberate steps. No black boxes, no automatic outreach &mdash; just sourced, reviewable signal.</p>
          </div>
          <div className="landing-steps">
            <article className="landing-step reveal" style={{ "--i": 0 } as CSSProperties}>
              <span className="landing-step-num">01</span>
              <span className="landing-step-icon">
                <GitBranch className="ui-icon" />
              </span>
              <h3>Import</h3>
              <p>
                Start from a GitHub username or public link. OpenDinq ingests public repositories,
                topics, and activity as evidence.
              </p>
            </article>
            <article className="landing-step reveal" style={{ "--i": 1 } as CSSProperties}>
              <span className="landing-step-num">02</span>
              <span className="landing-step-icon">
                <Layers className="ui-icon" />
              </span>
              <h3>Deterministic cards</h3>
              <p>
                Public signals become curated profile cards &mdash; summary, skills, selected works,
                and timeline &mdash; generated the same way every time.
              </p>
            </article>
            <article className="landing-step reveal" style={{ "--i": 2 } as CSSProperties}>
              <span className="landing-step-num">03</span>
              <span className="landing-step-icon">
                <Search className="ui-icon" />
              </span>
              <h3>Evidence-backed search</h3>
              <p>
                Ask in natural language and get ranked people with explanations and source links,
                so you can verify before you trust.
              </p>
            </article>
          </div>
        </section>

        {/* Evidence / differentiators */}
        <section id="evidence" className="landing-container landing-section" aria-labelledby="evidence-title">
          <div className="landing-section-head reveal">
            <p className="landing-kicker">Evidence by design</p>
            <h2 id="evidence-title">Differentiators that hold up.</h2>
            <p>The MVP is built around trust and reviewability, not volume.</p>
          </div>
          <div className="landing-features">
            <article className="landing-feature reveal" style={{ "--i": 0 } as CSSProperties}>
              <span className="landing-feature-icon">
                <CheckCheck className="ui-icon" />
              </span>
              <h3>Deterministic, not guessed</h3>
              <p>
                Cards and rankings are computed from sources with repeatable logic &mdash; no opaque
                generation hiding behind a confident tone.
              </p>
            </article>
            <article className="landing-feature reveal" style={{ "--i": 1 } as CSSProperties}>
              <span className="landing-feature-icon">
                <Link2 className="ui-icon" />
              </span>
              <h3>Every claim linked to source</h3>
              <p>
                Skills, works, and search results point back to the public artifact that supports
                them. Open it, read it, decide.
              </p>
            </article>
            <article className="landing-feature reveal" style={{ "--i": 2 } as CSSProperties}>
              <span className="landing-feature-icon">
                <ShieldCheck className="ui-icon" />
              </span>
              <h3>Local-first &amp; unauthenticated</h3>
              <p>
                Runs on your machine with no account and no tracking. Your imports and reviews stay
                yours.
              </p>
            </article>
            <article className="landing-feature reveal" style={{ "--i": 3 } as CSSProperties}>
              <span className="landing-feature-icon">
                <Layers className="ui-icon" />
              </span>
              <h3>Built for human review</h3>
              <p>
                Profiles move through a workspace where you verify matches and publish only what&rsquo;s
                right.
              </p>
            </article>
          </div>
        </section>

        {/* Showcase */}
        <section id="product" className="landing-container landing-showcase" aria-labelledby="showcase-title">
          <div className="landing-showcase-grid">
            <div className="landing-showcase-copy reveal">
              <p className="landing-kicker">A look inside</p>
              <h2 id="showcase-title">The same calm surface, end to end.</h2>
              <p style={{ color: "var(--ink-soft)", fontSize: "1.02rem", lineHeight: 1.6, margin: 0 }}>
                The landing page and the app share one token system, one type pair, and one
                restrained palette &mdash; so the product feels like a single, considered whole.
              </p>
              <ul>
                <li>
                  <Check className="ui-icon" /> Profile cards with a colored evidence spine
                </li>
                <li>
                  <Check className="ui-icon" /> Claims and sources you can expand and inspect
                </li>
                <li>
                  <Check className="ui-icon" /> A review workspace before anything is published
                </li>
              </ul>
              <Link className="btn btn-ghost" href="/discover">
                Open Discover <ArrowRight className="ui-icon" />
              </Link>
            </div>

            <div className="reveal" style={{ "--i": 1 } as CSSProperties}>
              <p className="landing-window-tag">
                <span className="landing-window-tag-dot" aria-hidden="true" /> Example search results
              </p>
              <div
                className="landing-window"
                role="img"
                aria-label="Example of OpenDinq search results with ranked people and evidence"
              >
                <div className="landing-window-bar">
                  <span className="landing-dots" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </span>
                  <span className="landing-url">
                    <Search className="ui-icon" /> discover &middot; &ldquo;distributed systems, Rust&rdquo;
                  </span>
                </div>
                <div className="landing-window-body">
                  <div className="mock-card">
                    <div
                      style={{
                        display: "flex",
                        alignItems: "baseline",
                        justifyContent: "space-between",
                        gap: 12,
                      }}
                    >
                      <h3>Grace Hopper</h3>
                      <span className="mock-evidence">
                        <span>
                          <Link2 className="ui-icon" /> 94% match to your query
                        </span>
                      </span>
                    </div>
                    <p>Compiler pioneer &middot; verified across public sources</p>
                    <div className="mock-skills">
                      <span>Compilers</span>
                      <span>COBOL</span>
                      <span>Systems</span>
                    </div>
                  </div>
                  <div className="mock-card">
                    <div
                      style={{
                        display: "flex",
                        alignItems: "baseline",
                        justifyContent: "space-between",
                        gap: 12,
                      }}
                    >
                      <h3>Margaret Hamilton</h3>
                      <span className="mock-evidence">
                        <span>
                          <Link2 className="ui-icon" /> 89% match to your query
                        </span>
                      </span>
                    </div>
                    <p>Software engineering &middot; verified across public sources</p>
                    <div className="mock-skills">
                      <span>Reliability</span>
                      <span>Apollo</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <p className="landing-window-caption">
              Ranked people for your query. <strong>Match</strong> shows how relevant each person is
              to what you searched &mdash; and every result links back to its source.
            </p>
          </div>
        </section>

        {/* CTA */}
        <section className="landing-container landing-cta" aria-labelledby="cta-title">
          <div className="landing-cta-inner reveal">
            <p className="landing-kicker">Get started</p>
            <h2 id="cta-title">Start with a single GitHub handle.</h2>
            <p>
              Import a profile, watch the evidence assemble, and discover people you can actually
              verify.
            </p>
            <div className="landing-actions">
              <Link className="btn btn-primary" href="/import">
                <GitBranch className="ui-icon" /> Import a profile
              </Link>
              <Link className="btn btn-ghost" href="/generate">
                Generate from a query <ArrowRight className="ui-icon" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="landing-footer">
        <div className="landing-container landing-footer-inner">
          <span className="landing-footer-brand">
            <img src="/opendinq-logo-web.png" alt="OpenDinq" />
          </span>
          <nav className="landing-footer-links" aria-label="Footer">
            <Link href="/import">Import</Link>
            <Link href="/discover">Discover</Link>
            <Link href="/generate">Generate</Link>
            <a href="#how">How it works</a>
          </nav>
          <small>
            OpenDinq is a clean-room, evidence-backed people-discovery tool. Local-first and
            unauthenticated.
          </small>
        </div>
      </footer>
    </div>
  );
}
