export type Severity = "High" | "Medium" | "Low";
export type Direction = "positive" | "negative" | "mixed";
export type AssetClass = "Equity" | "ETF";
export type ChainKind = "macro" | "driver" | "sector" | "holding" | "index";
export type ExposureTone = "positive" | "negative" | "neutral";

export interface Holding {
  id: string;
  ticker: string;
  name: string;
  sector: string;
  exchange: string;
  assetClass: AssetClass;
  weight: number;
}

export interface SourceEvidence {
  name: string;
  detail: string;
  time: string;
}

export interface ImpactChainNode {
  id: string;
  label: string;
  kind: ChainKind;
  direction: "up" | "down" | "mixed";
}

export interface GraphNode extends ImpactChainNode {
  x: number;
  y: number;
  emphasis: "high" | "medium" | "low";
}

export interface GraphEdge {
  from: string;
  to: string;
  label: string;
  tone: ExposureTone;
}

export interface ExposureItem {
  label: string;
  value: string;
  tone: ExposureTone;
}

export interface HistoryPoint {
  label: string;
  value: number;
}

export interface ImpactLensModel {
  signalId: string;
  summary: string;
  exposures: ExposureItem[];
  graphNodes: GraphNode[];
  graphEdges: GraphEdge[];
  historyPoints: HistoryPoint[];
  evidence: SourceEvidence[];
}

export interface Signal {
  id: string;
  headline: string;
  timestampIst: string;
  severity: Severity;
  direction: Direction;
  summary: string;
  affectedHoldings: string[];
  drivers: string[];
  confidence: number;
  chain: ImpactChainNode[];
  sources: SourceEvidence[];
  actionHint: string;
  lens: ImpactLensModel;
}

export interface MorningBriefSection {
  id: string;
  title: string;
  items: string[];
}

export interface AlertInterrupt {
  id: string;
  signalId: string;
  title: string;
  urgency: "High" | "Medium";
  body: string;
}

export interface MarketPulseMetric {
  label: string;
  value: string;
  tone: ExposureTone;
}

export interface MarketPulse {
  labels: string[];
  series: Array<{
    id: string;
    label: string;
    points: number[];
    tone: "blue" | "violet" | "lime";
  }>;
  metrics: MarketPulseMetric[];
}

export interface PortfolioMeta {
  name: string;
  mode: string;
  venue: string;
  lastUpdatedIst: string;
}
