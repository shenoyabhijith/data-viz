export type ChartType = "line" | "bar" | "pie" | "area" | "scatter" | "heatmap";
export type EvidenceType = "chart" | "table" | "quote" | "stat";

export interface SourceRef {
  id: string;
  title: string;
  url?: string;
  pages?: string;
  retrievedAt?: string;
}

export interface Footnote {
  id: string;   // "fn-1"
  text: string; // referenced in prose as [^fn-1]
}

export interface Exhibit {
  id: string;   // "fig-1"
  title: string;
  type: EvidenceType;
  chartType?: ChartType;
  datasetId?: string;
  table?: { columns: string[]; rows: (string|number|null)[][] };
  quote?: { text: string; speaker?: string };
  stat?: { label: string; value: string; delta?: string };
  notes?: string[];
}

export interface Dataset {
  id: string;
  title: string;
  x?: string[];
  y?: number[];
  series?: { name: string; y: number[] }[];
  categories?: string[];
  values?: number[];
  unit?: string;
  timescale?: "daily" | "weekly" | "monthly" | "quarterly" | "yearly";
}

export interface Claim {
  id: string;             // "clm-1"
  thesis: string;         // one-sentence claim
  summary: string;        // 2–5 sentences
  exhibits: string[];     // ["fig-2","fig-3"]
  discussion: string[];   // paragraphs
  implications?: string[];
  counterpoints?: string[];
  confidence?: number;    // 0..1
  footnotes?: string[];   // ["fn-2","fn-5"]
}

export interface Chapter {
  id: string;          // "ch-2"
  title: string;
  intro?: string;      // lead paragraph
  claims: Claim[];
}

export interface Scenario {
  name: string;        // "Base" | "Bull" | "Bear"
  horizon: string;     // "12 months"
  assumptions: string[];
  outcomes: { metric: string; value: number; unit?: string }[];
  chartExhibitId?: string;
}

export interface Story {
  reportId: string;
  title: string;
  abstract: string;
  executiveSummary: string[];  // bullets
  chapters: Chapter[];
  scenarios?: Scenario[];
  datasets: Dataset[];
  exhibits: Exhibit[];
  sources: SourceRef[];
  footnotes?: Footnote[];
  meta: {
    createdAt: string;
    author?: string;
    sourceFile?: string;
    tokens?: number;
    models?: string[];
  };
}