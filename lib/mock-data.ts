import {
  AlertInterrupt,
  Holding,
  MarketPulse,
  MorningBriefSection,
  PortfolioMeta,
  Signal,
  Severity,
} from "@/lib/types";

export const portfolioMeta: PortfolioMeta = {
  name: "India Core Alpha",
  mode: "Post-close readout",
  venue: "NSE • BSE • IST",
  lastUpdatedIst: "31 Mar 2026 • 15:38 IST",
};

export const holdings: Holding[] = [
  {
    id: "hdfcbank",
    ticker: "HDFCBANK",
    name: "HDFC Bank",
    sector: "Banking / NBFCs",
    exchange: "NSE",
    assetClass: "Equity",
    weight: 18,
  },
  {
    id: "reliance",
    ticker: "RELIANCE",
    name: "Reliance Industries",
    sector: "Energy / OMCs",
    exchange: "NSE",
    assetClass: "Equity",
    weight: 16,
  },
  {
    id: "tcs",
    ticker: "TCS",
    name: "Tata Consultancy Services",
    sector: "IT services",
    exchange: "NSE",
    assetClass: "Equity",
    weight: 14,
  },
  {
    id: "indigo",
    ticker: "INDIGO",
    name: "InterGlobe Aviation",
    sector: "Aviation",
    exchange: "NSE",
    assetClass: "Equity",
    weight: 11,
  },
  {
    id: "asianpaints",
    ticker: "ASIANPAINT",
    name: "Asian Paints",
    sector: "FMCG / consumer",
    exchange: "NSE",
    assetClass: "Equity",
    weight: 8,
  },
  {
    id: "lt",
    ticker: "LT",
    name: "Larsen & Toubro",
    sector: "Industrials / capital goods",
    exchange: "NSE",
    assetClass: "Equity",
    weight: 10,
  },
  {
    id: "niftybees",
    ticker: "NIFTYBEES",
    name: "Nippon India ETF Nifty BeES",
    sector: "Index ETF",
    exchange: "NSE",
    assetClass: "ETF",
    weight: 13,
  },
  {
    id: "bankbees",
    ticker: "BANKBEES",
    name: "Nippon India ETF Bank BeES",
    sector: "Banking ETF",
    exchange: "NSE",
    assetClass: "ETF",
    weight: 10,
  },
];

const sourceList = (first: string, second: string, third: string) => [
  {
    name: "Desk synthesis",
    detail: first,
    time: "15:10 IST",
  },
  {
    name: "Market breadth check",
    detail: second,
    time: "14:42 IST",
  },
  {
    name: "Portfolio mapper",
    detail: third,
    time: "15:26 IST",
  },
];

const severityRank = (severity: Severity) => {
  if (severity === "High") {
    return 3;
  }

  if (severity === "Medium") {
    return 2;
  }

  return 1;
};

const signalData = [
  {
    id: "brent-aviation-paints",
    headline:
      "Brent closes above $88; input-cost stress is back on Indian aviation and paints",
    timestampIst: "15:18 IST",
    severity: "High",
    direction: "negative",
    summary:
      "Freight disruption risk kept crude elevated into the India close, reopening margin pressure for domestic crude-sensitive names.",
    affectedHoldings: ["indigo", "asianpaints", "niftybees"],
    drivers: ["Brent crude", "Freight risk", "Input inflation"],
    confidence: 78,
    chain: [
      {
        id: "brent-up",
        label: "Brent crude +3.1%",
        kind: "macro",
        direction: "up",
      },
      {
        id: "costs-up",
        label: "ATF and solvent costs up",
        kind: "driver",
        direction: "up",
      },
      {
        id: "margin-down",
        label: "Margin pressure returns",
        kind: "sector",
        direction: "down",
      },
      {
        id: "holdings-down",
        label: "INDIGO • ASIANPAINT",
        kind: "holding",
        direction: "down",
      },
    ],
    sources: sourceList(
      "Brent strength held through the close rather than fading intraday.",
      "Crude-sensitive sectors underperformed the broad tape into the final hour.",
      "The portfolio has 19% direct or adjacent exposure through INDIGO, ASIANPAINT, and index spillover."
    ),
    actionHint:
      "Watch commentary around fare discipline and pricing power before treating the move as transient.",
    lens: {
      signalId: "brent-aviation-paints",
      summary:
        "This is a classic India-market second-order signal: crude is not the holding, but it resets expectations for domestic margin profiles in airlines and paints immediately.",
      exposures: [
        {
          label: "Direct exposure",
          value: "INDIGO, ASIANPAINT",
          tone: "negative",
        },
        {
          label: "Portfolio drag",
          value: "19% exposed or adjacent",
          tone: "negative",
        },
        {
          label: "Index spillover",
          value: "Mild pressure on NIFTYBEES",
          tone: "neutral",
        },
      ],
      graphNodes: [
        {
          id: "n1",
          label: "Brent +3.1%",
          kind: "macro",
          direction: "up",
          x: 50,
          y: 12,
          emphasis: "high",
        },
        {
          id: "n2",
          label: "ATF / solvents",
          kind: "driver",
          direction: "up",
          x: 24,
          y: 38,
          emphasis: "medium",
        },
        {
          id: "n3",
          label: "Margin reset",
          kind: "driver",
          direction: "down",
          x: 54,
          y: 46,
          emphasis: "medium",
        },
        {
          id: "n4",
          label: "Aviation",
          kind: "sector",
          direction: "down",
          x: 20,
          y: 74,
          emphasis: "high",
        },
        {
          id: "n5",
          label: "Paints",
          kind: "sector",
          direction: "down",
          x: 76,
          y: 72,
          emphasis: "high",
        },
        {
          id: "n6",
          label: "INDIGO",
          kind: "holding",
          direction: "down",
          x: 13,
          y: 90,
          emphasis: "high",
        },
        {
          id: "n7",
          label: "ASIANPAINT",
          kind: "holding",
          direction: "down",
          x: 84,
          y: 90,
          emphasis: "high",
        },
      ],
      graphEdges: [
        { from: "n1", to: "n2", label: "cost input", tone: "negative" },
        { from: "n1", to: "n3", label: "inflation pulse", tone: "negative" },
        { from: "n2", to: "n4", label: "fuel burden", tone: "negative" },
        { from: "n3", to: "n5", label: "raw material squeeze", tone: "negative" },
        { from: "n4", to: "n6", label: "direct", tone: "negative" },
        { from: "n5", to: "n7", label: "direct", tone: "negative" },
      ],
      historyPoints: [
        { label: "Feb 24", value: 41 },
        { label: "May 24", value: 55 },
        { label: "Aug 24", value: 47 },
        { label: "Nov 24", value: 61 },
        { label: "Jan 25", value: 58 },
        { label: "Now", value: 72 },
      ],
      evidence: sourceList(
        "Indian aviation names lost momentum as crude stopped mean-reverting intraday.",
        "Paints remained laggard despite supportive consumption prints.",
        "The portfolio mapper assigns this signal one of the highest direct margin sensitivities."
      ),
    },
  },
  {
    id: "rbi-liquidity-banks",
    headline:
      "RBI liquidity comfort cools short-end yields; private banks regain tone into the close",
    timestampIst: "14:54 IST",
    severity: "High",
    direction: "positive",
    summary:
      "Funding-cost anxiety eased after liquidity commentary stayed constructive, helping private banks and Bank Nifty beta recover late.",
    affectedHoldings: ["hdfcbank", "bankbees", "niftybees"],
    drivers: ["RBI liquidity", "Money-market yields", "Private bank sentiment"],
    confidence: 74,
    chain: [
      {
        id: "rbi",
        label: "Liquidity comfort",
        kind: "macro",
        direction: "up",
      },
      {
        id: "yield-down",
        label: "Short-end yields cool",
        kind: "driver",
        direction: "down",
      },
      {
        id: "bank-tone",
        label: "Banking risk premium eases",
        kind: "sector",
        direction: "up",
      },
      {
        id: "bank-holdings",
        label: "HDFCBANK • BANKBEES",
        kind: "holding",
        direction: "up",
      },
    ],
    sources: sourceList(
      "Short-end funding stress did not intensify after the policy commentary digest.",
      "Private banks outperformed PSU peers in the final ninety minutes.",
      "The portfolio is overweight banks through HDFC Bank and Bank BeES."
    ),
    actionHint:
      "If this tone sustains into pre-open tomorrow, expect leadership from quality private banks rather than rate-sensitive cyclicals.",
    lens: {
      signalId: "rbi-liquidity-banks",
      summary:
        "This is a direct India-only signal. The RBI tone matters because it changes the market's near-term view on funding stress and bank risk premia almost immediately.",
      exposures: [
        {
          label: "Direct exposure",
          value: "HDFCBANK, BANKBEES",
          tone: "positive",
        },
        {
          label: "Portfolio lift",
          value: "28% bank-linked weight",
          tone: "positive",
        },
        {
          label: "Confidence",
          value: "74% with policy follow-through",
          tone: "neutral",
        },
      ],
      graphNodes: [
        {
          id: "b1",
          label: "RBI comfort",
          kind: "macro",
          direction: "up",
          x: 50,
          y: 14,
          emphasis: "high",
        },
        {
          id: "b2",
          label: "Money-market yields",
          kind: "driver",
          direction: "down",
          x: 28,
          y: 42,
          emphasis: "medium",
        },
        {
          id: "b3",
          label: "Funding stress",
          kind: "driver",
          direction: "down",
          x: 68,
          y: 44,
          emphasis: "medium",
        },
        {
          id: "b4",
          label: "Private banks",
          kind: "sector",
          direction: "up",
          x: 26,
          y: 76,
          emphasis: "high",
        },
        {
          id: "b5",
          label: "HDFCBANK",
          kind: "holding",
          direction: "up",
          x: 16,
          y: 90,
          emphasis: "high",
        },
        {
          id: "b6",
          label: "BANKBEES",
          kind: "holding",
          direction: "up",
          x: 74,
          y: 86,
          emphasis: "high",
        },
      ],
      graphEdges: [
        { from: "b1", to: "b2", label: "policy tone", tone: "positive" },
        { from: "b1", to: "b3", label: "funding comfort", tone: "positive" },
        { from: "b2", to: "b4", label: "valuation support", tone: "positive" },
        { from: "b3", to: "b4", label: "risk premium", tone: "positive" },
        { from: "b4", to: "b5", label: "direct", tone: "positive" },
        { from: "b4", to: "b6", label: "sector beta", tone: "positive" },
      ],
      historyPoints: [
        { label: "Dec 24", value: 40 },
        { label: "Jan 25", value: 46 },
        { label: "Mar 25", value: 51 },
        { label: "Jul 25", value: 54 },
        { label: "Dec 25", value: 62 },
        { label: "Now", value: 69 },
      ],
      evidence: sourceList(
        "Late-session breadth in private banks improved without a major index expansion.",
        "Bank BeES saw cleaner rotation than the broader financial basket.",
        "This remains more policy-sensitive than earnings-sensitive in the next session."
      ),
    },
  },
  {
    id: "rupee-it-tailwind",
    headline:
      "Rupee near 83.24 keeps the translation tailwind alive for large-cap Indian IT exporters",
    timestampIst: "13:22 IST",
    severity: "Medium",
    direction: "positive",
    summary:
      "The rupee's softer print supports earnings translation for exporters, offering a cushion even as global tech spending signals stay mixed.",
    affectedHoldings: ["tcs", "niftybees"],
    drivers: ["USD/INR", "Export mix", "Earnings translation"],
    confidence: 67,
    chain: [
      {
        id: "fx",
        label: "USD/INR firm",
        kind: "macro",
        direction: "up",
      },
      {
        id: "translation",
        label: "Revenue translation lifts",
        kind: "driver",
        direction: "up",
      },
      {
        id: "it-tone",
        label: "IT downside cushioned",
        kind: "sector",
        direction: "up",
      },
      {
        id: "it-holdings",
        label: "TCS • NIFTYBEES",
        kind: "holding",
        direction: "up",
      },
    ],
    sources: sourceList(
      "The rupee remained soft even as domestic risk appetite steadied.",
      "IT laggards found support despite a mixed global cue backdrop.",
      "TCS remains the cleanest exporter sensitivity in the current book."
    ),
    actionHint:
      "Watch tomorrow's open for whether currency support can offset macro caution from US demand commentary.",
    lens: {
      signalId: "rupee-it-tailwind",
      summary:
        "This is a balancing signal rather than a pure bullish one. The rupee helps TCS earnings translation, but the market will still ask whether demand holds.",
      exposures: [
        {
          label: "Direct exposure",
          value: "TCS",
          tone: "positive",
        },
        {
          label: "Index linkage",
          value: "NIFTYBEES gets mild support",
          tone: "neutral",
        },
        {
          label: "Confidence",
          value: "67%",
          tone: "neutral",
        },
      ],
      graphNodes: [
        {
          id: "c1",
          label: "USD/INR 83.24",
          kind: "macro",
          direction: "up",
          x: 50,
          y: 14,
          emphasis: "high",
        },
        {
          id: "c2",
          label: "Translation tailwind",
          kind: "driver",
          direction: "up",
          x: 32,
          y: 44,
          emphasis: "medium",
        },
        {
          id: "c3",
          label: "IT earnings cushion",
          kind: "sector",
          direction: "up",
          x: 62,
          y: 66,
          emphasis: "medium",
        },
        {
          id: "c4",
          label: "TCS",
          kind: "holding",
          direction: "up",
          x: 30,
          y: 88,
          emphasis: "high",
        },
        {
          id: "c5",
          label: "NIFTYBEES",
          kind: "holding",
          direction: "mixed",
          x: 80,
          y: 88,
          emphasis: "low",
        },
      ],
      graphEdges: [
        { from: "c1", to: "c2", label: "currency", tone: "positive" },
        { from: "c2", to: "c3", label: "earnings support", tone: "positive" },
        { from: "c3", to: "c4", label: "direct", tone: "positive" },
        { from: "c3", to: "c5", label: "index mix", tone: "neutral" },
      ],
      historyPoints: [
        { label: "Sep 24", value: 48 },
        { label: "Nov 24", value: 45 },
        { label: "Jan 25", value: 53 },
        { label: "Apr 25", value: 57 },
        { label: "Oct 25", value: 51 },
        { label: "Now", value: 60 },
      ],
      evidence: sourceList(
        "USD/INR did not mean-revert despite calmer domestic risk appetite.",
        "Large-cap IT recovered more than mid-cap peers intraday.",
        "The effect stays constructive but not strong enough to erase demand concerns."
      ),
    },
  },
  {
    id: "infra-capex-lt",
    headline:
      "Fresh capex pipeline chatter keeps capital-goods leadership intact; LT remains a direct beneficiary",
    timestampIst: "12:34 IST",
    severity: "High",
    direction: "positive",
    summary:
      "Order-book optimism held through midday as the market leaned into domestic execution visibility across rail, roads, and energy-linked capex.",
    affectedHoldings: ["lt", "niftybees"],
    drivers: ["Government capex", "Execution visibility", "Order books"],
    confidence: 76,
    chain: [
      {
        id: "capex",
        label: "Capex pipeline firms",
        kind: "macro",
        direction: "up",
      },
      {
        id: "orderbooks",
        label: "Order books rerated",
        kind: "driver",
        direction: "up",
      },
      {
        id: "industrial-tone",
        label: "Capital goods leadership",
        kind: "sector",
        direction: "up",
      },
      {
        id: "lt-holdings",
        label: "LT • NIFTYBEES",
        kind: "holding",
        direction: "up",
      },
    ],
    sources: sourceList(
      "Domestic execution names held gains without broad cyclical rotation fading.",
      "Capital goods breadth outperformed headline index breadth by midday.",
      "The portfolio carries direct industrial exposure through LT and ETF beta."
    ),
    actionHint:
      "If overnight global risk is calm, this is the cleanest candidate to retain leadership at the next open.",
    lens: {
      signalId: "infra-capex-lt",
      summary:
        "This signal is one of the cleanest domestic growth narratives in the book: execution visibility matters more here than global macro noise.",
      exposures: [
        {
          label: "Direct exposure",
          value: "LT",
          tone: "positive",
        },
        {
          label: "Portfolio support",
          value: "23% with index overlap",
          tone: "positive",
        },
        {
          label: "Confidence",
          value: "76%",
          tone: "neutral",
        },
      ],
      graphNodes: [
        {
          id: "d1",
          label: "Domestic capex",
          kind: "macro",
          direction: "up",
          x: 50,
          y: 16,
          emphasis: "high",
        },
        {
          id: "d2",
          label: "Order visibility",
          kind: "driver",
          direction: "up",
          x: 34,
          y: 42,
          emphasis: "medium",
        },
        {
          id: "d3",
          label: "Capital goods",
          kind: "sector",
          direction: "up",
          x: 64,
          y: 64,
          emphasis: "high",
        },
        {
          id: "d4",
          label: "LT",
          kind: "holding",
          direction: "up",
          x: 34,
          y: 88,
          emphasis: "high",
        },
        {
          id: "d5",
          label: "NIFTYBEES",
          kind: "holding",
          direction: "mixed",
          x: 80,
          y: 88,
          emphasis: "low",
        },
      ],
      graphEdges: [
        { from: "d1", to: "d2", label: "policy spend", tone: "positive" },
        { from: "d2", to: "d3", label: "execution rerate", tone: "positive" },
        { from: "d3", to: "d4", label: "direct", tone: "positive" },
        { from: "d3", to: "d5", label: "index breadth", tone: "neutral" },
      ],
      historyPoints: [
        { label: "Q1", value: 46 },
        { label: "Q2", value: 55 },
        { label: "Q3", value: 59 },
        { label: "Q4", value: 62 },
        { label: "Q1 FY27", value: 67 },
        { label: "Now", value: 74 },
      ],
      evidence: sourceList(
        "Capital-goods leadership was broad enough to feel more structural than speculative.",
        "LT retained relative strength against the benchmark through midday.",
        "The market is rewarding execution visibility more than cyclicality here."
      ),
    },
  },
  {
    id: "fii-financials-volatility",
    headline:
      "FII selling returns to frontline financials; DII support limits the drawdown but keeps Bank Nifty choppy",
    timestampIst: "11:47 IST",
    severity: "Medium",
    direction: "mixed",
    summary:
      "The market absorbed another round of foreign selling in financials, but the tape still looks fragile enough to keep banking beta two-way.",
    affectedHoldings: ["hdfcbank", "bankbees", "niftybees"],
    drivers: ["FII flows", "Bank Nifty", "Domestic support"],
    confidence: 63,
    chain: [
      {
        id: "fii",
        label: "FII selling resumes",
        kind: "macro",
        direction: "down",
      },
      {
        id: "volatility",
        label: "Bank beta turns choppy",
        kind: "driver",
        direction: "mixed",
      },
      {
        id: "dii",
        label: "DII support limits damage",
        kind: "sector",
        direction: "mixed",
      },
      {
        id: "bank-positions",
        label: "HDFCBANK • BANKBEES",
        kind: "holding",
        direction: "mixed",
      },
    ],
    sources: sourceList(
      "The flow signal weakened leadership more than it changed the closing trend.",
      "Domestic buying stopped the tape from becoming disorderly.",
      "This signal is more about near-term path than outright direction."
    ),
    actionHint:
      "Keep bank exposure constructive, but expect intraday shakeouts if foreign risk appetite remains soft.",
    lens: {
      signalId: "fii-financials-volatility",
      summary:
        "This is a mixed signal: domestic support matters, but the character of the move argues for volatility rather than clean trend continuation.",
      exposures: [
        {
          label: "Direct exposure",
          value: "HDFCBANK, BANKBEES",
          tone: "neutral",
        },
        {
          label: "Net read",
          value: "Constructive but choppy",
          tone: "neutral",
        },
        {
          label: "Confidence",
          value: "63%",
          tone: "neutral",
        },
      ],
      graphNodes: [
        {
          id: "e1",
          label: "FII selling",
          kind: "macro",
          direction: "down",
          x: 50,
          y: 16,
          emphasis: "high",
        },
        {
          id: "e2",
          label: "Bank beta",
          kind: "driver",
          direction: "mixed",
          x: 32,
          y: 44,
          emphasis: "medium",
        },
        {
          id: "e3",
          label: "DII cushion",
          kind: "driver",
          direction: "up",
          x: 70,
          y: 44,
          emphasis: "medium",
        },
        {
          id: "e4",
          label: "HDFCBANK",
          kind: "holding",
          direction: "mixed",
          x: 26,
          y: 86,
          emphasis: "medium",
        },
        {
          id: "e5",
          label: "BANKBEES",
          kind: "holding",
          direction: "mixed",
          x: 74,
          y: 86,
          emphasis: "medium",
        },
      ],
      graphEdges: [
        { from: "e1", to: "e2", label: "risk-off", tone: "negative" },
        { from: "e1", to: "e3", label: "offset", tone: "neutral" },
        { from: "e2", to: "e4", label: "swing", tone: "neutral" },
        { from: "e3", to: "e5", label: "support", tone: "positive" },
      ],
      historyPoints: [
        { label: "Mon", value: 60 },
        { label: "Tue", value: 42 },
        { label: "Wed", value: 55 },
        { label: "Thu", value: 47 },
        { label: "Fri", value: 58 },
        { label: "Now", value: 50 },
      ],
      evidence: sourceList(
        "Foreign selling was visible, but not broad enough to break the domestic bid.",
        "The sector tape now looks rotational rather than one-way.",
        "This is a sizing and timing warning more than a structural downgrade."
      ),
    },
  },
  {
    id: "us-it-demand-check",
    headline:
      "US demand caution leaks into Indian IT sentiment; TCS stays supported by FX but deal-velocity risk is back on screen",
    timestampIst: "10:56 IST",
    severity: "Medium",
    direction: "negative",
    summary:
      "A global demand check is relevant only because of Indian IT export exposure; it does not hit the book directly, but it softens conviction on aggressive upside.",
    affectedHoldings: ["tcs", "niftybees"],
    drivers: ["US tech spend", "Deal velocity", "Indian IT exports"],
    confidence: 65,
    chain: [
      {
        id: "us-demand",
        label: "US demand slows",
        kind: "macro",
        direction: "down",
      },
      {
        id: "it-demand",
        label: "Deal velocity pressure",
        kind: "driver",
        direction: "down",
      },
      {
        id: "exporters",
        label: "Indian IT exporters",
        kind: "sector",
        direction: "down",
      },
      {
        id: "tcs-holdings",
        label: "TCS • NIFTYBEES",
        kind: "holding",
        direction: "down",
      },
    ],
    sources: sourceList(
      "The global cue matters because Indian IT revenue still runs through US spending discipline.",
      "Local IT names underperformed even with currency support in place.",
      "The portfolio has direct large-cap exporter exposure through TCS."
    ),
    actionHint:
      "Treat FX support as cushioning, not thesis-changing, until the demand read improves.",
    lens: {
      signalId: "us-it-demand-check",
      summary:
        "This is exactly the kind of global event that Market Oracle should localize: the event is external, but the portfolio impact is through Indian exporter dependency.",
      exposures: [
        {
          label: "Direct exposure",
          value: "TCS",
          tone: "negative",
        },
        {
          label: "Offset",
          value: "Rupee tailwind softens the blow",
          tone: "neutral",
        },
        {
          label: "Confidence",
          value: "65%",
          tone: "neutral",
        },
      ],
      graphNodes: [
        {
          id: "f1",
          label: "US demand caution",
          kind: "macro",
          direction: "down",
          x: 50,
          y: 16,
          emphasis: "high",
        },
        {
          id: "f2",
          label: "Deal velocity",
          kind: "driver",
          direction: "down",
          x: 28,
          y: 44,
          emphasis: "medium",
        },
        {
          id: "f3",
          label: "Indian IT",
          kind: "sector",
          direction: "down",
          x: 64,
          y: 66,
          emphasis: "high",
        },
        {
          id: "f4",
          label: "TCS",
          kind: "holding",
          direction: "down",
          x: 30,
          y: 88,
          emphasis: "high",
        },
        {
          id: "f5",
          label: "FX cushion",
          kind: "driver",
          direction: "up",
          x: 82,
          y: 42,
          emphasis: "low",
        },
      ],
      graphEdges: [
        { from: "f1", to: "f2", label: "budget caution", tone: "negative" },
        { from: "f2", to: "f3", label: "guidance pressure", tone: "negative" },
        { from: "f3", to: "f4", label: "direct", tone: "negative" },
        { from: "f5", to: "f4", label: "offset", tone: "neutral" },
      ],
      historyPoints: [
        { label: "Sep", value: 63 },
        { label: "Nov", value: 56 },
        { label: "Jan", value: 61 },
        { label: "Feb", value: 48 },
        { label: "Mar", value: 54 },
        { label: "Now", value: 46 },
      ],
      evidence: sourceList(
        "Local IT underperformed enough for the global cue to matter.",
        "FX support prevented the move from becoming disorderly.",
        "This is not a panic signal, but it is a conviction check."
      ),
    },
  },
  {
    id: "reliance-refining-tailwind",
    headline:
      "Refining spread resilience and retail steadiness keep RELIANCE in the constructive bucket despite crude noise",
    timestampIst: "09:41 IST",
    severity: "Medium",
    direction: "positive",
    summary:
      "Crude is a risk input, but integrated energy still retains relative resilience when refining and retail narratives remain supportive.",
    affectedHoldings: ["reliance", "niftybees"],
    drivers: ["Refining spreads", "Retail demand", "Integrated margin mix"],
    confidence: 69,
    chain: [
      {
        id: "grm",
        label: "Refining spreads hold",
        kind: "driver",
        direction: "up",
      },
      {
        id: "integrated",
        label: "Integrated margin mix",
        kind: "sector",
        direction: "up",
      },
      {
        id: "reliance-holdings",
        label: "RELIANCE • NIFTYBEES",
        kind: "holding",
        direction: "up",
      },
    ],
    sources: sourceList(
      "Energy moved differently from crude-sensitive discretionary sectors.",
      "Integrated names held relative strength despite broader commodity volatility.",
      "Reliance remains one of the cleaner portfolio stabilizers during macro churn."
    ),
    actionHint:
      "Use this as balance against crude-sensitive losers rather than a pure oil call.",
    lens: {
      signalId: "reliance-refining-tailwind",
      summary:
        "This is not the same signal as crude strength. RELIANCE is helped by the integrated mix holding together even while oil hurts other parts of the book.",
      exposures: [
        {
          label: "Direct exposure",
          value: "RELIANCE",
          tone: "positive",
        },
        {
          label: "Portfolio balance",
          value: "Offsets crude-sensitive names",
          tone: "positive",
        },
        {
          label: "Confidence",
          value: "69%",
          tone: "neutral",
        },
      ],
      graphNodes: [
        {
          id: "g1",
          label: "Refining spreads",
          kind: "driver",
          direction: "up",
          x: 50,
          y: 18,
          emphasis: "high",
        },
        {
          id: "g2",
          label: "Integrated mix",
          kind: "sector",
          direction: "up",
          x: 44,
          y: 48,
          emphasis: "medium",
        },
        {
          id: "g3",
          label: "RELIANCE",
          kind: "holding",
          direction: "up",
          x: 34,
          y: 84,
          emphasis: "high",
        },
        {
          id: "g4",
          label: "NIFTYBEES",
          kind: "holding",
          direction: "mixed",
          x: 76,
          y: 84,
          emphasis: "low",
        },
      ],
      graphEdges: [
        { from: "g1", to: "g2", label: "margin support", tone: "positive" },
        { from: "g2", to: "g3", label: "direct", tone: "positive" },
        { from: "g2", to: "g4", label: "index support", tone: "neutral" },
      ],
      historyPoints: [
        { label: "Oct", value: 44 },
        { label: "Dec", value: 52 },
        { label: "Jan", value: 49 },
        { label: "Feb", value: 57 },
        { label: "Mar", value: 61 },
        { label: "Now", value: 64 },
      ],
      evidence: sourceList(
        "Integrated energy outperformed pure crude-sensitive names early in the session.",
        "Retail steadiness kept the constructive narrative intact.",
        "This is useful as a hedge inside the same macro regime."
      ),
    },
  },
 ] satisfies Signal[];

export const signals: Signal[] = [...signalData].sort(
  (left, right) => severityRank(right.severity) - severityRank(left.severity)
);

export const holdingMap = new Map(holdings.map((holding) => [holding.id, holding]));

export const marketPulse: MarketPulse = {
  labels: ["09:15", "10:30", "11:45", "13:00", "14:15", "15:30"],
  series: [
    {
      id: "nifty",
      label: "Nifty breadth",
      points: [38, 44, 41, 49, 53, 56],
      tone: "blue",
    },
    {
      id: "banking",
      label: "Banking pulse",
      points: [46, 39, 42, 48, 54, 57],
      tone: "violet",
    },
    {
      id: "crude",
      label: "Brent risk",
      points: [58, 62, 64, 69, 71, 74],
      tone: "lime",
    },
  ],
  metrics: [
    {
      label: "Book exposed to bank beta",
      value: "28%",
      tone: "positive",
    },
    {
      label: "Crude-sensitive weight",
      value: "19%",
      tone: "negative",
    },
    {
      label: "Exporter cushion",
      value: "14%",
      tone: "neutral",
    },
  ],
};

export const morningBrief: MorningBriefSection[] = [
  {
    id: "what-changed",
    title: "What Changed",
    items: signals.slice(0, 3).map((signal) => signal.headline),
  },
  {
    id: "portfolio-impact",
    title: "Portfolio Impact",
    items: [
      "Banks recovered into the close after RBI liquidity comfort cooled short-end stress.",
      "Crude strength is the sharpest downside risk for INDIGO and ASIANPAINT into the next session.",
      "TCS still has FX support, but global demand caution caps aggressive upside positioning.",
    ],
  },
  {
    id: "what-to-watch",
    title: "What to Watch",
    items: [
      "Pre-open reaction in private banks will tell you if today's RBI read has legs.",
      "Any overnight fade in Brent would materially improve the tone for crude-sensitive discretionary names.",
      "Watch whether domestic capex leaders retain breadth without needing broad cyclical risk-on support.",
    ],
  },
];

export const signalInterrupts: AlertInterrupt[] = signals
  .filter((signal) => signal.severity !== "Low")
  .slice(0, 3)
  .map((signal) => ({
    id: `${signal.id}-interrupt`,
    signalId: signal.id,
    title: signal.headline,
    urgency: signal.severity === "High" ? "High" : "Medium",
    body: signal.summary,
  }));

export const marketNarrative =
  "This demo book leans into Indian banks, industrial execution, and large-cap liquidity, while staying exposed to crude-sensitive downside through aviation and consumer inputs.";
