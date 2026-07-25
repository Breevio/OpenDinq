import type { CSSProperties } from "react";
import Link from "next/link";
import { UserPlus, ArrowRight } from "lucide-react";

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
            <Link href="/generate">Generate</Link>
            <Link href="/discover">Discover</Link>
          </nav>
            <div className="landing-nav-cta">
            <Link className="btn btn-primary btn-sm" href="/generate">
              Get started <ArrowRight className="ui-icon" />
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
              OpenDinq turns public profile data into reviewable,
              evidence-backed profiles — so every claim links back to its source.
            </p>
            <div className="landing-actions">
              <Link className="btn btn-primary" href="/generate">
                <UserPlus className="ui-icon" /> Generate a profile
              </Link>
              <Link className="btn btn-ghost" href="/discover">
                Explore Discover <ArrowRight className="ui-icon" />
              </Link>
            </div>
          </div>

          <figure className="landing-demo reveal" style={{ "--i": 1 } as CSSProperties}>
            <img
              src="/opendinq-demo.png"
              alt="The real OpenDinq Generate page, where you enter a person, username, or public link to produce an evidence-backed profile."
              width={1440}
              height={900}
              loading="eager"
            />
            <figcaption>
              This is the real OpenDinq — describe a person and get an
              evidence-backed profile you can verify.
            </figcaption>
          </figure>
        </section>

        {/* How it works */}
        <section id="how" className="landing-container landing-section" aria-labelledby="how-title">
          <div className="landing-section-head reveal">
            <p className="landing-kicker">How it works</p>
            <h2 id="how-title">From a handle to a reviewed profile.</h2>
          </div>
            <ol className="landing-steps">
            <li className="landing-step reveal" style={{ "--i": 0 } as CSSProperties}>
              <span className="landing-step-label">Describe a person</span>
              <p>Enter a name, username, or public link — GitHub or anywhere public.</p>
            </li>
            <li className="landing-step reveal" style={{ "--i": 1 } as CSSProperties}>
              <span className="landing-step-label">Evidence-backed profile</span>
              <p>OpenDinq builds a reviewable profile with cards and source-linked claims.</p>
            </li>
            <li className="landing-step reveal" style={{ "--i": 2 } as CSSProperties}>
              <span className="landing-step-label">Discover &amp; search</span>
              <p>Search existing profiles by skill, claim, or artifact — every result links to its source.</p>
            </li>
          </ol>
        </section>

        {/* CTA */}
        <section className="landing-container landing-cta" aria-labelledby="cta-title">
          <div className="landing-cta-inner reveal">
            <h2 id="cta-title">Start with a person — no account, no setup.</h2>
            <div className="landing-actions">
              <Link className="btn btn-primary" href="/generate">
                <UserPlus className="ui-icon" /> Generate a profile
              </Link>
              <Link className="btn btn-ghost" href="/discover">
                Explore Discover <ArrowRight className="ui-icon" />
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
            <Link href="/generate">Generate</Link>
            <Link href="/discover">Discover</Link>
            <Link href="/import">Import</Link>
          </nav>
          <small>Local-first and unauthenticated — no account, no tracking.</small>
        </div>
      </footer>
    </div>
  );
}
