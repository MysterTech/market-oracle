import { CSSProperties } from "react";
import { GraphEdge, GraphNode, HistoryPoint, MarketPulse } from "@/lib/types";

function buildLinePath(points: number[], width: number, height: number) {
  if (points.length === 0) {
    return "";
  }

  const max = Math.max(...points);
  const min = Math.min(...points);
  const range = max - min || 1;

  return points
    .map((point, index) => {
      const x = (index / (points.length - 1 || 1)) * width;
      const y = height - ((point - min) / range) * height;
      return `${index === 0 ? "M" : "L"} ${x.toFixed(2)} ${y.toFixed(2)}`;
    })
    .join(" ");
}

function buildAreaPath(points: number[], width: number, height: number) {
  if (points.length === 0) {
    return "";
  }

  const line = buildLinePath(points, width, height);
  return `${line} L ${width} ${height} L 0 ${height} Z`;
}

function toneClass(tone: "blue" | "violet" | "lime") {
  if (tone === "violet") {
    return "violet";
  }

  if (tone === "lime") {
    return "lime";
  }

  return "blue";
}

export function SparkTrack({
  points,
  tone,
}: {
  points: number[];
  tone: "blue" | "violet" | "lime";
}) {
  const width = 132;
  const height = 50;

  return (
    <svg
      className={`spark-track spark-track--${toneClass(tone)}`}
      viewBox={`0 0 ${width} ${height}`}
      role="presentation"
    >
      <path className="spark-track__area" d={buildAreaPath(points, width, height)} />
      <path className="spark-track__line" d={buildLinePath(points, width, height)} />
    </svg>
  );
}

export function PulseChart({ pulse }: { pulse: MarketPulse }) {
  const width = 320;
  const height = 160;

  return (
    <div className="pulse-chart">
      <svg viewBox={`0 0 ${width} ${height}`} role="presentation">
        {pulse.series.map((series) => (
          <g key={series.id}>
            <path
              className={`pulse-chart__series pulse-chart__series--${toneClass(series.tone)}`}
              d={buildLinePath(series.points, width, height)}
            />
          </g>
        ))}
      </svg>
      <div className="pulse-chart__legend">
        {pulse.series.map((series) => (
          <div className="pulse-chart__legend-item" key={series.id}>
            <span className={`pulse-chart__dot pulse-chart__dot--${toneClass(series.tone)}`} />
            <span>{series.label}</span>
          </div>
        ))}
      </div>
      <div className="pulse-chart__labels">
        {pulse.labels.map((label) => (
          <span key={label}>{label}</span>
        ))}
      </div>
    </div>
  );
}

export function MiniHistoryChart({ points }: { points: HistoryPoint[] }) {
  const width = 280;
  const height = 96;
  const values = points.map((point) => point.value);

  return (
    <div className="mini-history">
      <svg viewBox={`0 0 ${width} ${height}`} role="presentation">
        <path className="mini-history__area" d={buildAreaPath(values, width, height)} />
        <path className="mini-history__line" d={buildLinePath(values, width, height)} />
      </svg>
      <div className="mini-history__labels">
        {points.map((point) => (
          <span key={point.label}>{point.label}</span>
        ))}
      </div>
    </div>
  );
}

export function CausalGraph({
  nodes,
  edges,
}: {
  nodes: GraphNode[];
  edges: GraphEdge[];
}) {
  const nodeMap = new Map(nodes.map((node) => [node.id, node]));

  return (
    <div className="causal-graph">
      {edges.map((edge) => {
        const from = nodeMap.get(edge.from);
        const to = nodeMap.get(edge.to);

        if (!from || !to) {
          return null;
        }

        const dx = to.x - from.x;
        const dy = to.y - from.y;
        const length = Math.hypot(dx, dy);
        const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
        const style = {
          left: `${from.x}%`,
          top: `${from.y}%`,
          width: `${length}%`,
          transform: `translateY(-50%) rotate(${angle}deg)`,
        } satisfies CSSProperties;
        const labelStyle = {
          left: `${(from.x + to.x) / 2}%`,
          top: `${(from.y + to.y) / 2}%`,
        } satisfies CSSProperties;

        return (
          <div key={`${edge.from}-${edge.to}`}>
            <span className={`causal-graph__edge causal-graph__edge--${edge.tone}`} style={style} />
            <span className="causal-graph__label" style={labelStyle}>
              {edge.label}
            </span>
          </div>
        );
      })}

      {nodes.map((node) => {
        const style = {
          left: `${node.x}%`,
          top: `${node.y}%`,
        } satisfies CSSProperties;

        return (
          <div
            className={`causal-graph__node causal-graph__node--${node.emphasis} causal-graph__node--${node.direction}`}
            key={node.id}
            style={style}
          >
            <span className="causal-graph__node-ring" />
            <span className="causal-graph__node-copy">{node.label}</span>
          </div>
        );
      })}
    </div>
  );
}
