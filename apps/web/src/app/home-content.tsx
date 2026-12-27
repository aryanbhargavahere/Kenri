"use client";

import Link from "next/link";
import { Catalog } from "./catalog";
import { LifeEventScreener } from "./life-event-screener";
import { useI18n } from "./locale-provider";
import { Icon } from "./ui-icon";

export function HomeContent() {
  const { t } = useI18n();

  return (
    <>
      <section className="hero shell" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow">{t("home.eyebrow")}</p>
          <h1 id="hero-title">
            {t("home.title_prefix")}<br /> <em>{t("home.title_emphasis")}</em>
          </h1>
          <p>{t("home.subtitle")}</p>
          <div className="hero-actions">
            <a className="button primary" href="#screen">{t("home.screen")} <Icon name="arrow" /></a>
            <a className="quiet-link" href="#browse">{t("home.explore")} <Icon name="arrow" /></a>
            <Link className="quiet-link" href="/workspace/">{t("home.contribute")} <Icon name="arrow" /></Link>
          </div>
          <p className="hero-meta">
            {t("home.meta_live")} <span aria-hidden="true">·</span> {t("home.meta_wasm")}
          </p>
        </div>
        <div className="hero-art" aria-hidden="true">
          {/* Static export serves an optimized local source. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/community-hero.webp" width="1000" height="750" alt="" fetchPriority="high" />
        </div>
      </section>

      <section id="checks" className="check-band" aria-labelledby="checks-heading">
        <div className="shell check-band-inner">
          <div className="section-heading">
            <h2 id="checks-heading">{t("checks.heading")}</h2>
            <p>{t("checks.subtitle")}</p>
          </div>
          <ul className="featured-grid">
            <li className="featured-card">
              <Icon name="shield" />
              <p className="card-meta">{t("home.feature_privacy_meta")}</p>
              <h3><a href="#browse">{t("home.feature_privacy_title")}</a></h3>
              <p className="card-meta">{t("home.feature_privacy_body")}</p>
            </li>
            <li className="featured-card">
              <Icon name="check" />
              <p className="card-meta">{t("home.feature_logic_meta")}</p>
              <h3><a href="#browse">{t("home.feature_logic_title")}</a></h3>
              <p className="card-meta">{t("home.feature_logic_body")}</p>
            </li>
            <li className="featured-card">
              <Icon name="book" />
              <p className="card-meta">{t("home.feature_citations_meta")}</p>
              <h3><a href="#updates">{t("home.feature_citations_title")}</a></h3>
              <p className="card-meta">{t("home.feature_citations_body")}</p>
            </li>
          </ul>
        </div>
      </section>

      <div className="shell content">
        <section className="how-it-works" aria-labelledby="how-heading">
          <div className="section-heading">
            <p className="eyebrow">How Kenri works</p>
            <h2 id="how-heading">From finding support to applying on the official site</h2>
          </div>
          <ol className="steps-grid">
            <li className="panel step-card">
              <span className="step-num" aria-hidden="true">01</span>
              <h3>Find programs for your region</h3>
              <p className="muted">Browse verified government benefits, scholarships, healthcare, and housing support by country and need.</p>
            </li>
            <li className="panel step-card">
              <span className="step-num" aria-hidden="true">02</span>
              <h3>Check privately in your browser</h3>
              <p className="muted">Where an interactive rulepack is available, answers stay inside your tab and run locally via WebAssembly.</p>
            </li>
            <li className="panel step-card">
              <span className="step-num" aria-hidden="true">03</span>
              <h3>Apply directly with the agency</h3>
              <p className="muted">Follow the cited official source link and print your document checklist. Kenri never collects applications.</p>
            </li>
          </ol>
        </section>

        <section id="screen" className="screener-section" aria-labelledby="screen-heading">
          <div className="section-heading">
            <h2 id="screen-heading">{t("screener.heading")}</h2>
            <p>{t("screener.subtitle")}</p>
          </div>
          <LifeEventScreener />
        </section>

        <section id="browse" aria-labelledby="browse-heading">
          <div className="section-heading">
            <h2 id="browse-heading">{t("browse.heading")}</h2>
            <p>{t("browse.subtitle")}</p>
          </div>
          <Catalog />
        </section>

        <section id="updates" className="updates" aria-labelledby="updates-heading">
          <div className="section-heading">
            <h2 id="updates-heading">{t("updates.heading")}</h2>
            <p>{t("updates.subtitle")}</p>
          </div>
          <div className="update-grid">
            <article className="panel update">
              <p className="card-meta">{t("home.update_workflow_meta")}</p>
              <h3><Link href="/workspace/" prefetch={false}>{t("home.update_workflow_title")}</Link></h3>
              <p className="muted">{t("home.update_workflow_body")}</p>
              <Link href="/workspace/" prefetch={false}>{t("catalog.open_workspace")} <Icon name="arrow" /></Link>
            </article>
            <article className="panel update">
              <p className="card-meta">{t("home.update_spec_meta")}</p>
              <h3><a href="https://github.com/SynthReaper/Kenri" rel="noreferrer">{t("home.update_spec_title")}</a></h3>
              <p className="muted">{t("home.update_spec_body")}</p>
              <a href="https://github.com/SynthReaper/Kenri/issues" rel="noreferrer">{t("footer.roadmap")} <Icon name="external" /></a>
            </article>
          </div>
        </section>
      </div>
    </>
  );
}
