export type GeneralArchitectureId = "web" | "app" | "ai" | "privacy";
export type PaymentArchitectureId = "payment-card" | "payment-ips" | "payment-link" | "payment-crypto";
export type ArchitectureId = GeneralArchitectureId | PaymentArchitectureId | "reliability";

export type DiagramNode = {
  kind: string;
  name: string;
  detail: string;
  separate?: boolean;
};

export type Phase = {
  title: string;
  caption: string;
  decisionTitle: string;
  decision: string;
  artifactLabel: string;
  artifact: string;
  nodes: DiagramNode[];
  tests?: string[];
};

export type ResultRow = [label: string, outcome: string, state: "ok" | "attention" | ""];

export type PaymentSimulation = {
  kind: "delay" | "duplicate";
  reference: string;
  expired?: boolean;
  waiting: string;
  confirmed: string;
  review: string;
  businessAction: string;
};

export type ReliabilitySimulation = {
  trigger: string;
  caption: string;
  metrics: string[];
  readings: [ReliabilityReading, ReliabilityReading, ReliabilityReading];
};

export type ReliabilityReading = {
  latency: number[];
  hotspot?: number;
  diagnosis: string;
  userImpact: string;
  operation: string;
};

type CaseDescription = {
  label: string;
  input: string;
  rule: string;
  check: string;
};

export type EdgeCase = CaseDescription & (
  | { bookingRace: true; code: string; source: string }
  | { bookingRace?: false; rows: ResultRow[]; payment?: undefined; reliability?: undefined }
  | { bookingRace?: false; payment: PaymentSimulation; reliability?: undefined }
  | { bookingRace?: false; payment?: undefined; reliability: ReliabilitySimulation }
);

export type ExtraDiagram = {
  title: string;
  caption: string;
  steps: [label: string, detail: string][];
  note: string;
};

export type Scenario = {
  title: string;
  problem: string;
  phases: [Phase, Phase, Phase, Phase];
  edgeCases: [EdgeCase, EdgeCase];
  diagrams: [ExtraDiagram, ExtraDiagram, ExtraDiagram];
};
