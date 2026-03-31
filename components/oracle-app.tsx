"use client";

import Link from "next/link";
import { useState } from "react";
import { CausalGraph, MiniHistoryChart, PulseChart, SparkTrack } from "@/components/data-viz";
import {
  AlertsIcon,
  ArrowDownIcon,
  ArrowUpIcon,
  BriefIcon,
  ChevronRightIcon,
  CloseIcon,
  FeedIcon,
  LensIcon,
  OracleMark,
  PortfolioIcon,
} from "@/components/icons";
import {
  holdingMap,
  holdings,
  marketNarrative,
  marketPulse,
  morningBrief,
  portfolioMeta,
  signalInterrupts,
  signals,
} from "@/lib/mock-data";
import { AlertInterrupt, Direction, Holding, Signal } from "@/lib/types";

type ContextView = "brief" | "alerts";
type MobileView = "feed" | "brief" | "alerts";

function directionTone(direction: Direction) {
  if (direction === "positive") {
    return "positive";
  }

  if (direction === "negative") {
    return "negative";
  }

  return "mixed";
}

function holdingLabel(ids: string[]) {
  return ids
    .map((id) => holdingMap.get(id)?.ticker)
    .filter(Boolean)
    .join(" • ");
}

function holdingObjects(ids: string[]) {
  return ids
    .map((id) => holdingMap.get(id))
    .filter((holding): holding is Holding => Boolean(holding));
}

function InterruptsPanel({
  alerts,
  onOpen,
}: {
  alerts: AlertInterrupt[];
  onOpen: (signalId: string) => void;
}) {
  return (
    <section className="context-card" data-testid="signal-interrupts">
      <div className="context-card__header">
        <div>
          <p className="section-kicker">Signal Interrupts</p>
          <h2>Only high-conviction disruptions break through here.</h2>
        </div>
      </div>
      <div className="interrupt-list">
        {alerts.map((alert) => (
          <button
            className={`interrupt-card interrupt-card--${alert.urgency.toLowerCase()}`}
            key={alert.id}
            onClick={() => onOpen(alert.signalId)}
            type="button"
          >
            <span className="interrupt-card__urgency">{alert.urgency}</span>
            <strong>{alert.title}</strong>
            <p>{alert.body}</p>
            <span className="interrupt-card__link">
              Open signal
              <ChevronRightIcon />
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}

function MorningBriefPanel() {
  return (
    <section className="context-card" data-testid="morning-brief">
      <div className="context-card__header">
        <div>
          <p className="section-kicker">Morning Brief</p>
          <h2>Structured like an analyst note, not a news digest.</h2>
        </div>
      </div>
      <div className="brief-sections">
        {morningBrief.map((section) => (
          <article className="brief-section" key={section.id}>
            <header>
              <span>{section.title}</span>
            </header>
            <ul>
              {section.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

function PortfolioContext() {
  return (
    <section className="context-card">
      <div className="context-card__header">
        <div>
          <p className="section-kicker">Portfolio Context</p>
          <h2>The book is long India liquidity, but not immune to crude and global demand.</h2>
        </div>
      </div>
      <p className="portfolio-context__copy">{marketNarrative}</p>
      <div className="portfolio-context__stack">
        {holdings.map((holding) => (
          <div className="portfolio-holding" key={holding.id}>
            <div>
              <strong>{holding.ticker}</strong>
              <span>{holding.sector}</span>
            </div>
            <div className="portfolio-holding__weight">
              <span>{holding.weight}%</span>
              <div>
                <i style={{ width: `${holding.weight}%` }} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function MarketPulsePanel() {
  return (
    <section className="context-card">
      <div className="context-card__header">
        <div>
          <p className="section-kicker">Market Pulse</p>
          <h2>Quick context for how the India tape evolved through the day.</h2>
        </div>
      </div>
      <PulseChart pulse={marketPulse} />
      <div className="pulse-metrics">
        {marketPulse.metrics.map((metric) => (
          <article className={`pulse-metric pulse-metric--${metric.tone}`} key={metric.label}>
            <span>{metric.label}</span>
            <strong>{metric.value}</strong>
          </article>
        ))}
      </div>
    </section>
  );
}

function SignalCard({
  signal,
  active,
  index,
  onOpen,
}: {
  signal: Signal;
  active: boolean;
  index: number;
  onOpen: (signalId: string) => void;
}) {
  const affected = holdingObjects(signal.affectedHoldings);
  const sparkTone =
    signal.direction === "positive"
      ? "blue"
      : signal.direction === "negative"
        ? "lime"
        : "violet";

  return (
    <button
      className={`signal-card signal-card--${directionTone(signal.direction)} ${active ? "is-active" : ""}`}
      data-testid={`signal-card-${signal.id}`}
      onClick={() => onOpen(signal.id)}
      style={{ ["--signal-index" as string]: index } as React.CSSProperties}
      type="button"
    >
      <div className="signal-card__topline">
        <div className="signal-card__drivers">
          {signal.drivers.map((driver) => (
            <span className="signal-chip" key={driver}>
              {driver}
            </span>
          ))}
        </div>
        <span className="signal-card__time">{signal.timestampIst}</span>
      </div>

      <div className="signal-card__headline-row">
        <div>
          <h3>{signal.headline}</h3>
          <p>{signal.summary}</p>
        </div>
        <div className={`impact-badge impact-badge--${signal.severity.toLowerCase()}`}>
          <span>{signal.severity}</span>
        </div>
      </div>

      <div className="signal-card__impact-row">
        <div>
          <span className="signal-card__label">Affected holdings</span>
          <strong>{holdingLabel(signal.affectedHoldings)}</strong>
        </div>
        <div className="signal-card__holdings">
          {affected.map((holding) => (
            <span className="holding-pill" key={holding.id}>
              {holding.ticker}
            </span>
          ))}
        </div>
      </div>

      <div className="causal-strip">
        {signal.chain.map((item, itemIndex) => (
          <div className="causal-strip__item" key={item.id}>
            <span className={`causal-strip__node causal-strip__node--${item.direction}`}>
              {item.direction === "up" ? <ArrowUpIcon /> : item.direction === "down" ? <ArrowDownIcon /> : <span className="causal-strip__mixed" />}
              {item.label}
            </span>
            {itemIndex < signal.chain.length - 1 ? (
              <ChevronRightIcon className="causal-strip__arrow" />
            ) : null}
          </div>
        ))}
      </div>

      <div className="signal-card__footer">
        <div className="signal-card__note">
          <span>Confidence {signal.confidence}%</span>
          <p>{signal.actionHint}</p>
        </div>
        <SparkTrack
          points={signal.lens.historyPoints.map((point) => point.value)}
          tone={sparkTone}
        />
      </div>
    </button>
  );
}

function ImpactLens({
  signal,
  onClose,
  mobile,
}: {
  signal: Signal;
  onClose: () => void;
  mobile?: boolean;
}) {
  return (
    <section
      className={`lens-panel ${mobile ? "lens-panel--mobile" : ""}`}
      data-testid="impact-lens"
    >
      <div className="lens-panel__top">
        <div>
          <p className="section-kicker">Impact Lens</p>
          <h2>{signal.headline}</h2>
          <p>{signal.lens.summary}</p>
        </div>
        <button className="icon-button icon-button--ghost" onClick={onClose} type="button">
          <CloseIcon />
        </button>
      </div>

      <div className="lens-card lens-card--graph">
        <div className="context-card__header">
          <div>
            <p className="section-kicker">Causal Field</p>
            <h3>Event -&gt; dependency -&gt; Indian holding impact</h3>
          </div>
          <div className={`impact-badge impact-badge--${signal.severity.toLowerCase()}`}>
            <span>{signal.severity}</span>
          </div>
        </div>
        <CausalGraph nodes={signal.lens.graphNodes} edges={signal.lens.graphEdges} />
      </div>

      <div className="lens-exposures">
        {signal.lens.exposures.map((exposure) => (
          <article className={`lens-exposure lens-exposure--${exposure.tone}`} key={exposure.label}>
            <span>{exposure.label}</span>
            <strong>{exposure.value}</strong>
          </article>
        ))}
      </div>

      <div className="lens-card">
        <div className="context-card__header">
          <div>
            <p className="section-kicker">Historical Reaction</p>
            <h3>How comparable setups have translated into conviction.</h3>
          </div>
        </div>
        <MiniHistoryChart points={signal.lens.historyPoints} />
      </div>

      <div className="lens-card">
        <div className="context-card__header">
          <div>
            <p className="section-kicker">Evidence Stack</p>
            <h3>Why this signal is surfaced now.</h3>
          </div>
        </div>
        <ul className="evidence-list">
          {signal.lens.evidence.map((item) => (
            <li key={`${item.name}-${item.time}`}>
              <strong>{item.name}</strong>
              <p>{item.detail}</p>
              <span>{item.time}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function UtilityRail({
  contextView,
  isLensOpen,
  selectedSignalId,
  onFeed,
  onBrief,
  onAlerts,
  onLens,
}: {
  contextView: ContextView;
  isLensOpen: boolean;
  selectedSignalId: string | null;
  onFeed: () => void;
  onBrief: () => void;
  onAlerts: () => void;
  onLens: () => void;
}) {
  return (
    <aside className="utility-rail">
      <div className="utility-rail__brand">
        <OracleMark />
      </div>
      <div className="utility-rail__group">
        <button
          aria-label="Oracle Feed"
          className={`icon-button ${!selectedSignalId && contextView === "brief" ? "is-active" : ""}`}
          onClick={onFeed}
          title="Oracle Feed"
          type="button"
        >
          <FeedIcon />
        </button>
        <button
          aria-label="Morning Brief"
          className={`icon-button ${!selectedSignalId && contextView === "brief" ? "is-active" : ""}`}
          onClick={onBrief}
          title="Morning Brief"
          type="button"
        >
          <BriefIcon />
        </button>
        <button
          aria-label="Signal Interrupts"
          className={`icon-button ${!selectedSignalId && contextView === "alerts" ? "is-active" : ""}`}
          onClick={onAlerts}
          title="Signal Interrupts"
          type="button"
        >
          <AlertsIcon />
        </button>
        <button
          aria-label="Impact Lens"
          className={`icon-button ${isLensOpen ? "is-active" : ""}`}
          onClick={onLens}
          title="Open Impact Lens"
          type="button"
        >
          <LensIcon />
        </button>
        <Link
          aria-label="Portfolio page"
          className="icon-button"
          href="/portfolio"
          title="Portfolio page"
        >
          <PortfolioIcon />
        </Link>
      </div>
      <div className="utility-rail__footer">
        <span>IST</span>
      </div>
    </aside>
  );
}

export function OracleApp() {
  const [selectedSignalId, setSelectedSignalId] = useState<string | null>(null);
  const [contextView, setContextView] = useState<ContextView>("brief");
  const [mobileView, setMobileView] = useState<MobileView>("feed");

  const selectedSignal = signals.find((signal) => signal.id === selectedSignalId) ?? null;

  const openSignal = (signalId: string) => {
    setSelectedSignalId(signalId);
  };

  const showFeed = () => {
    setSelectedSignalId(null);
    setMobileView("feed");
  };

  const showBrief = () => {
    setSelectedSignalId(null);
    setContextView("brief");
    setMobileView("brief");
  };

  const showAlerts = () => {
    setSelectedSignalId(null);
    setContextView("alerts");
    setMobileView("alerts");
  };

  const showLens = () => {
    if (!selectedSignalId) {
      setSelectedSignalId(signals[0]?.id ?? null);
    }
  };

  return (
    <main className="oracle-shell">
      <div className="oracle-shell__glow oracle-shell__glow--violet" />
      <div className="oracle-shell__glow oracle-shell__glow--blue" />
      <div className="oracle-shell__glow oracle-shell__glow--lime" />

      <UtilityRail
        contextView={contextView}
        isLensOpen={Boolean(selectedSignal)}
        onAlerts={showAlerts}
        onBrief={showBrief}
        onFeed={showFeed}
        onLens={showLens}
        selectedSignalId={selectedSignalId}
      />

      <div className="oracle-stage">
        <header className="oracle-header">
          <div className="oracle-header__copy">
            <p className="section-kicker">Market Oracle</p>
            <h1>What matters to your India book right now.</h1>
            <p>
              A portfolio-aware intelligence surface that resolves Indian market events into
              ranked, causal signals instead of making you scan raw headlines.
            </p>
          </div>

          <div className="oracle-header__status">
            <div className="status-pill">
              <span>{portfolioMeta.mode}</span>
              <strong>{portfolioMeta.venue}</strong>
            </div>
            <div className="status-pill status-pill--accent">
              <span>Demo portfolio</span>
              <strong>{portfolioMeta.name}</strong>
            </div>
            <div className="status-pill">
              <span>Last refresh</span>
              <strong>{portfolioMeta.lastUpdatedIst}</strong>
            </div>
          </div>
        </header>

        <div className="mobile-switcher">
          <button
            className={mobileView === "feed" ? "is-active" : ""}
            data-testid="mobile-feed-tab"
            onClick={showFeed}
            type="button"
          >
            Feed
          </button>
          <button
            className={mobileView === "brief" ? "is-active" : ""}
            data-testid="mobile-brief-tab"
            onClick={showBrief}
            type="button"
          >
            Brief
          </button>
          <button
            className={mobileView === "alerts" ? "is-active" : ""}
            data-testid="mobile-alerts-tab"
            onClick={showAlerts}
            type="button"
          >
            Alerts
          </button>
        </div>

        <section className="oracle-layout">
          <div className={`feed-column ${mobileView !== "feed" ? "is-hidden-on-mobile" : ""}`}>
            <section className="feed-hero" data-testid="oracle-stack">
              <div>
                <p className="section-kicker">Oracle Stack</p>
                <h2>Ranked by portfolio impact, not chronology.</h2>
              </div>
              <div className="feed-hero__meta">
                <span>India-only mock universe</span>
                <span>{signals.length} live signals</span>
              </div>
            </section>

            <div className="signal-stack">
              {signals.map((signal, index) => (
                <SignalCard
                  active={signal.id === selectedSignalId}
                  index={index}
                  key={signal.id}
                  onOpen={openSignal}
                  signal={signal}
                />
              ))}
            </div>
          </div>

          <aside className="context-column context-column--desktop">
            {selectedSignal ? (
              <ImpactLens onClose={() => setSelectedSignalId(null)} signal={selectedSignal} />
            ) : (
              <>
                {contextView === "alerts" ? (
                  <InterruptsPanel alerts={signalInterrupts} onOpen={openSignal} />
                ) : (
                  <MorningBriefPanel />
                )}
                {contextView === "alerts" ? <MorningBriefPanel /> : <InterruptsPanel alerts={signalInterrupts} onOpen={openSignal} />}
                <PortfolioContext />
                <MarketPulsePanel />
              </>
            )}
          </aside>

          <div className={`context-column context-column--mobile ${mobileView !== "brief" ? "is-hidden-on-mobile" : ""}`}>
            <MorningBriefPanel />
            <PortfolioContext />
          </div>

          <div className={`context-column context-column--mobile ${mobileView !== "alerts" ? "is-hidden-on-mobile" : ""}`}>
            <InterruptsPanel alerts={signalInterrupts} onOpen={openSignal} />
            <MarketPulsePanel />
          </div>
        </section>
      </div>

      {selectedSignal ? (
        <div className="mobile-lens">
          <ImpactLens mobile onClose={() => setSelectedSignalId(null)} signal={selectedSignal} />
        </div>
      ) : null}
    </main>
  );
}
