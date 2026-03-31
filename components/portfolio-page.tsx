import Link from "next/link";
import { PulseChart } from "@/components/data-viz";
import { FeedIcon, OracleMark, PortfolioIcon } from "@/components/icons";
import { holdings, marketNarrative, marketPulse, portfolioMeta, signals } from "@/lib/mock-data";

const holdingRole: Record<string, string> = {
  HDFCBANK: "Quality private-bank anchor",
  RELIANCE: "Integrated energy ballast",
  TCS: "Exporter duration and FX cushion",
  INDIGO: "Domestic travel beta",
  ASIANPAINT: "Consumption with crude sensitivity",
  LT: "Capex execution proxy",
  NIFTYBEES: "Liquid index beta",
  BANKBEES: "Banking concentration amplifier",
};

const sectorExposure = holdings.reduce<Record<string, number>>((accumulator, holding) => {
  accumulator[holding.sector] = (accumulator[holding.sector] ?? 0) + holding.weight;
  return accumulator;
}, {});

const holdingSignalMap = holdings.map((holding) => {
  const relatedSignals = signals.filter((signal) => signal.affectedHoldings.includes(holding.id));
  const positiveCount = relatedSignals.filter((signal) => signal.direction === "positive").length;
  const negativeCount = relatedSignals.filter((signal) => signal.direction === "negative").length;

  return {
    holding,
    relatedSignals,
    netTone:
      positiveCount > negativeCount ? "Constructive" : negativeCount > positiveCount ? "Cautious" : "Balanced",
  };
});

const sortedSectorExposure = Object.entries(sectorExposure).sort((left, right) => right[1] - left[1]);

export function PortfolioPage() {
  return (
    <main className="oracle-shell">
      <div className="oracle-shell__glow oracle-shell__glow--violet" />
      <div className="oracle-shell__glow oracle-shell__glow--blue" />
      <div className="oracle-shell__glow oracle-shell__glow--lime" />

      <aside className="utility-rail">
        <div className="utility-rail__brand">
          <OracleMark />
        </div>
        <div className="utility-rail__group">
          <Link aria-label="Oracle Feed" className="icon-button" href="/" title="Oracle Feed">
            <FeedIcon />
          </Link>
          <Link
            aria-label="Portfolio page"
            className="icon-button is-active"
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

      <div className="oracle-stage">
        <header className="oracle-header oracle-header--portfolio">
          <div className="oracle-header__copy">
            <p className="section-kicker">Portfolio Page</p>
            <h1>Positioning, concentration, and which India signals can move the book.</h1>
            <p>
              The same mock universe, reframed from the portfolio side: concentration, sector
              skew, and signal overlap across the current India-focused holdings set.
            </p>
          </div>

          <div className="oracle-header__status">
            <div className="status-pill">
              <span>Portfolio</span>
              <strong>{portfolioMeta.name}</strong>
            </div>
            <div className="status-pill status-pill--accent">
              <span>Largest concentration</span>
              <strong>Banking + ETFs 41%</strong>
            </div>
            <div className="status-pill">
              <span>Navigate back</span>
              <strong>
                <Link href="/">Return to Oracle Feed</Link>
              </strong>
            </div>
          </div>
        </header>

        <section className="portfolio-grid">
          <section className="portfolio-hero-card">
            <div className="portfolio-hero-card__copy">
              <p className="section-kicker">Book Snapshot</p>
              <h2>Built for India liquidity leadership, with clear crude and global-demand fault lines.</h2>
              <p>{marketNarrative}</p>
            </div>

            <div className="portfolio-stats">
              <article className="portfolio-stat">
                <span>Total holdings</span>
                <strong>{holdings.length}</strong>
              </article>
              <article className="portfolio-stat">
                <span>Direct bank exposure</span>
                <strong>28%</strong>
              </article>
              <article className="portfolio-stat">
                <span>Crude-sensitive weight</span>
                <strong>19%</strong>
              </article>
              <article className="portfolio-stat">
                <span>Signal coverage</span>
                <strong>{signals.length} mapped events</strong>
              </article>
            </div>
          </section>

          <section className="context-card">
            <div className="context-card__header">
              <div>
                <p className="section-kicker">Sector Exposure</p>
                <h2>Concentration by sleeve, not just by ticker.</h2>
              </div>
            </div>
            <div className="portfolio-exposure-list">
              {sortedSectorExposure.map(([sector, weight]) => (
                <div className="portfolio-exposure-row" key={sector}>
                  <div>
                    <strong>{sector}</strong>
                    <span>{weight}% of book</span>
                  </div>
                  <div className="portfolio-exposure-row__bar">
                    <i style={{ width: `${weight}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="context-card">
            <div className="context-card__header">
              <div>
                <p className="section-kicker">Signal Overlap</p>
                <h2>Which holdings are carrying the most event surface area.</h2>
              </div>
            </div>
            <div className="portfolio-overlap-list">
              {holdingSignalMap.map(({ holding, relatedSignals, netTone }) => (
                <article className="portfolio-overlap-card" key={holding.id}>
                  <div>
                    <strong>{holding.ticker}</strong>
                    <span>{holdingRole[holding.ticker] ?? holding.sector}</span>
                  </div>
                  <div className="portfolio-overlap-card__meta">
                    <span>{relatedSignals.length} mapped signals</span>
                    <strong>{netTone}</strong>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="context-card">
            <div className="context-card__header">
              <div>
                <p className="section-kicker">Portfolio Pulse</p>
                <h2>Macro pressure points still resolve through the India tape in distinct ways.</h2>
              </div>
            </div>
            <PulseChart pulse={marketPulse} />
          </section>

          <section className="portfolio-holdings-card">
            <div className="context-card__header">
              <div>
                <p className="section-kicker">Holding Ledger</p>
                <h2>Every position with role, weight, and current signal context.</h2>
              </div>
            </div>
            <div className="portfolio-table">
              {holdingSignalMap.map(({ holding, relatedSignals, netTone }) => (
                <article className="portfolio-table__row" key={holding.id}>
                  <div>
                    <strong>{holding.ticker}</strong>
                    <span>{holding.name}</span>
                  </div>
                  <div>
                    <strong>{holding.weight}%</strong>
                    <span>{holding.assetClass}</span>
                  </div>
                  <div>
                    <strong>{holding.sector}</strong>
                    <span>{holding.exchange}</span>
                  </div>
                  <div>
                    <strong>{netTone}</strong>
                    <span>{relatedSignals[0]?.headline ?? "No active mapping"}</span>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </section>
      </div>
    </main>
  );
}
