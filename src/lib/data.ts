export interface Stock {
  id: string;
  ticker: string;
  name: string;
  price: number;
  change: string;
  metrics: {
    valuation: number;
    financialHealth: number;
    volatility: number;
  };
  summary: string;
}

export const STOCKS: Stock[] = [
  {
    id: "1",
    ticker: "RELIANCE",
    name: "Reliance Industries",
    price: 2456.80,
    change: "+1.2%",
    metrics: {
      valuation: 65,
      financialHealth: 88,
      volatility: 45,
    },
    summary: "A diversified conglomerate with strong cash flows from energy and growing retail/telecom dominance.",
  },
  {
    id: "2",
    ticker: "TCS",
    name: "Tata Consultancy Services",
    price: 3890.50,
    change: "-0.4%",
    metrics: {
      valuation: 72,
      financialHealth: 95,
      volatility: 30,
    },
    summary: "Global IT services leader with best-in-class margins and a fortress balance sheet.",
  },
  {
    id: "3",
    ticker: "HDFCBANK",
    name: "HDFC Bank",
    price: 1540.20,
    change: "+0.8%",
    metrics: {
      valuation: 58,
      financialHealth: 92,
      volatility: 35,
    },
    summary: "India's largest private sector bank, known for consistent growth and asset quality.",
  },
  {
    id: "4",
    ticker: "INFY",
    name: "Infosys Ltd",
    price: 1670.10,
    change: "+1.5%",
    metrics: {
      valuation: 68,
      financialHealth: 85,
      volatility: 55,
    },
    summary: "A major IT player focusing on digital transformation, though facing some near-term headwinds.",
  },
  {
    id: "5",
    ticker: "ADANIENT",
    name: "Adani Enterprises",
    price: 3120.45,
    change: "+3.2%",
    metrics: {
      valuation: 40,
      financialHealth: 60,
      volatility: 90,
    },
    summary: "A high-growth infrastructure incubator with significant leverage and higher market beta.",
  },
];
