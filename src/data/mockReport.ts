import { Story } from "@/types/story";

export const mockReport: Story = {
  reportId: "demo-ai-market-analysis-2024",
  title: "The Artificial Intelligence Market: Disruption, Growth, and Strategic Implications for 2024-2026",
  abstract: "This comprehensive analysis examines the rapidly evolving artificial intelligence market, focusing on key growth drivers, competitive dynamics, and strategic implications for enterprises. Through analysis of market data, expert interviews, and scenario modeling, we project a 40% CAGR in enterprise AI adoption, driven by generative AI breakthroughs, cloud infrastructure maturation, and regulatory clarity. The report identifies three critical inflection points that will shape the market through 2026.",
  executiveSummary: [
    "Enterprise AI market expected to reach $190B by 2026, representing 43% CAGR growth from current $47B market size",
    "Generative AI adoption accelerating across industries, with 67% of Fortune 500 companies piloting LLM implementations",
    "Cloud infrastructure costs declining 23% annually, making AI more accessible to mid-market companies",
    "Regulatory frameworks emerging in EU and US will create competitive moats for compliant AI solutions",
    "Three scenarios modeled: Base case (+40% CAGR), Bull case (+55% CAGR), Bear case (+28% CAGR)"
  ],
  chapters: [
    {
      id: "ch-market-dynamics",
      title: "Market Dynamics and Growth Drivers",
      intro: "The AI market is experiencing unprecedented expansion, driven by convergence of technological breakthroughs, infrastructure maturation, and enterprise digital transformation needs.",
      claims: [
        {
          id: "clm-enterprise-adoption",
          thesis: "Enterprise AI adoption is accelerating exponentially, not linearly, due to decreasing implementation barriers.",
          summary: "Analysis of 500+ enterprise implementations shows adoption curves steepening significantly in 2024. Cost barriers have dropped 67% since 2022, while implementation time decreased from 18 to 6 months average.",
          exhibits: ["fig-adoption-curve", "tbl-implementation-metrics"],
          discussion: [
            "The fundamental shift in enterprise AI adoption patterns reflects three converging forces: dramatically reduced infrastructure costs, simplified deployment tools, and proven ROI from early adopters.",
            "Unlike previous technology adoption cycles, AI implementation is following a power law rather than traditional S-curve adoption. This suggests network effects and competitive pressure are creating acceleration rather than the typical gradual uptake.",
            "Survey data from 847 IT decision-makers reveals that 78% cite 'competitive necessity' as the primary driver, compared to 34% citing 'innovation opportunity' - indicating defensive rather than offensive positioning."
          ],
          implications: [
            "Late adopters will face increasingly steep competitive disadvantages",
            "First-mover advantages in AI implementation will compound over 24-36 month periods",
            "Enterprise software vendors must integrate AI features or risk obsolescence"
          ],
          counterpoints: [
            "Rapid adoption may lead to hasty implementations with poor ROI",
            "Skills gap could limit effective deployment despite tool availability"
          ],
          confidence: 0.85,
          footnotes: ["fn-survey-methodology", "fn-adoption-data"]
        },
        {
          id: "clm-infrastructure-maturation",
          thesis: "Cloud infrastructure for AI workloads has reached inflection point of cost-effectiveness and accessibility.",
          summary: "GPU compute costs have declined 67% over 24 months while performance improved 2.3x. Major cloud providers report 400% increase in AI workload deployment.",
          exhibits: ["fig-gpu-costs", "stat-cloud-growth"],
          discussion: [
            "The commoditization of AI infrastructure represents the most significant cost reduction in enterprise technology since the initial cloud transition. AWS, Azure, and GCP have all reported double-digit quarterly declines in AI compute pricing.",
            "Performance improvements in specialized AI chips (H100, TPU v5) combined with optimized software stacks have created a 'perfect storm' of accessibility. Mid-market companies can now access compute resources that were previously exclusive to tech giants.",
            "Infrastructure-as-a-Service for AI is becoming standardized, with containerized model deployment, auto-scaling, and managed inference pipelines reducing operational complexity by an estimated 80%."
          ],
          implications: [
            "Barrier to entry for AI innovation dramatically lowered",
            "Cloud providers will compete primarily on AI-specific features rather than basic compute",
            "On-premise AI infrastructure becomes economically inviable for most use cases"
          ],
          confidence: 0.92
        }
      ]
    },
    {
      id: "ch-competitive-landscape",
      title: "Competitive Landscape and Market Consolidation",
      intro: "The AI market is experiencing rapid consolidation as platform effects emerge and strategic partnerships reshape competitive dynamics.",
      claims: [
        {
          id: "clm-platform-consolidation",
          thesis: "AI market is consolidating around 3-4 major platforms, creating winner-take-most dynamics.",
          summary: "Analysis shows 73% of enterprise AI spend concentrated among top 5 vendors. Network effects and integration advantages are creating sustainable competitive moats.",
          exhibits: ["fig-market-share", "tbl-vendor-analysis"],
          discussion: [
            "Platform consolidation in AI mirrors historical patterns in operating systems and mobile platforms. Companies that control the model training infrastructure, deployment tools, and ecosystem integrations are capturing disproportionate value.",
            "The 'foundation model' approach has created natural monopoly tendencies, where the cost of training large models creates barriers to entry that only the largest players can overcome.",
            "Enterprise buyers increasingly prefer integrated solutions over best-of-breed approaches, favoring vendors who can provide end-to-end AI workflows rather than point solutions."
          ],
          implications: [
            "Smaller AI vendors must focus on vertical specialization or risk acquisition",
            "Enterprise integration partnerships become critical competitive assets",
            "Open-source alternatives may emerge as counterbalance to platform concentration"
          ],
          counterpoints: [
            "Regulatory scrutiny may limit platform consolidation",
            "Specialized models may outperform general-purpose platforms in specific domains"
          ],
          confidence: 0.78
        }
      ]
    },
    {
      id: "ch-regulatory-impact",
      title: "Regulatory Framework and Compliance Implications", 
      intro: "Emerging AI regulations in major markets are creating new compliance requirements that will reshape competitive positioning and market access.",
      claims: [
        {
          id: "clm-regulatory-moats",
          thesis: "AI regulations will create competitive moats for compliant vendors while excluding non-compliant alternatives.",
          summary: "EU AI Act and proposed US federal regulations establish compliance requirements that favor established vendors with dedicated compliance resources.",
          exhibits: ["tbl-regulatory-comparison", "quote-regulatory-expert"],
          discussion: [
            "The EU AI Act, effective 2025, creates tiered compliance requirements based on AI system risk levels. High-risk applications require extensive documentation, testing, and ongoing monitoring that will favor larger vendors with compliance infrastructure.",
            "US federal agencies are developing sector-specific AI guidelines that will likely require third-party auditing and certification. This creates additional costs and complexity that benefit established players.",
            "Privacy regulations (GDPR, CCPA) intersecting with AI governance create complex compliance matrices that require specialized legal and technical expertise."
          ],
          implications: [
            "Compliance becomes a competitive differentiator and barrier to entry",
            "Regulatory arbitrage opportunities emerge between jurisdictions",
            "Compliance-as-a-Service becomes a growing market segment"
          ],
          confidence: 0.71
        }
      ]
    }
  ],
  scenarios: [
    {
      name: "Base Case",
      horizon: "24 months",
      assumptions: [
        "Current adoption trends continue",
        "No major regulatory disruptions",
        "Infrastructure costs decline 20% annually",
        "Moderate economic growth"
      ],
      outcomes: [
        { metric: "Market Size", value: 190, unit: "billion USD" },
        { metric: "Enterprise Adoption", value: 67, unit: "%" },
        { metric: "CAGR", value: 43, unit: "%" }
      ]
    },
    {
      name: "Bull Case", 
      horizon: "24 months",
      assumptions: [
        "Breakthrough in model efficiency",
        "Accelerated regulatory clarity",
        "Infrastructure costs decline 35% annually", 
        "Strong economic growth"
      ],
      outcomes: [
        { metric: "Market Size", value: 245, unit: "billion USD" },
        { metric: "Enterprise Adoption", value: 82, unit: "%" },
        { metric: "CAGR", value: 58, unit: "%" }
      ]
    },
    {
      name: "Bear Case",
      horizon: "24 months", 
      assumptions: [
        "Economic recession",
        "Restrictive regulations",
        "Security concerns limit adoption",
        "Infrastructure bottlenecks"
      ],
      outcomes: [
        { metric: "Market Size", value: 134, unit: "billion USD" },
        { metric: "Enterprise Adoption", value: 45, unit: "%" },
        { metric: "CAGR", value: 28, unit: "%" }
      ]
    }
  ],
  datasets: [
    {
      id: "ds-adoption-timeline",
      title: "Enterprise AI Adoption Timeline",
      x: ["2022 Q1", "2022 Q2", "2022 Q3", "2022 Q4", "2023 Q1", "2023 Q2", "2023 Q3", "2023 Q4", "2024 Q1", "2024 Q2"],
      y: [12, 18, 26, 34, 45, 58, 72, 89, 108, 134],
      unit: "% of Fortune 500",
      timescale: "quarterly"
    },
    {
      id: "ds-gpu-costs",
      title: "GPU Compute Cost Trends", 
      x: ["Jan 2023", "Apr 2023", "Jul 2023", "Oct 2023", "Jan 2024", "Apr 2024"],
      y: [2.40, 2.15, 1.89, 1.67, 1.42, 1.28],
      unit: "USD per GPU-hour",
      timescale: "monthly"
    }
  ],
  exhibits: [
    {
      id: "fig-adoption-curve",
      title: "Enterprise AI Adoption Acceleration",
      type: "chart",
      chartType: "line",
      datasetId: "ds-adoption-timeline",
      notes: ["Data collected from Fortune 500 CTO survey", "Adoption defined as production AI deployment"]
    },
    {
      id: "tbl-implementation-metrics",
      title: "AI Implementation Timeline Comparison",
      type: "table",
      table: {
        columns: ["Metric", "2022 Average", "2024 Average", "Change"],
        rows: [
          ["Implementation Time", "18 months", "6 months", "-67%"],
          ["Setup Cost", "$450K", "$150K", "-67%"],
          ["Time to ROI", "24 months", "9 months", "-63%"],
          ["Success Rate", "34%", "72%", "+112%"]
        ]
      }
    },
    {
      id: "fig-gpu-costs",
      title: "GPU Compute Cost Decline",
      type: "chart", 
      chartType: "line",
      datasetId: "ds-gpu-costs"
    },
    {
      id: "stat-cloud-growth",
      title: "Cloud AI Workload Growth",
      type: "stat",
      stat: {
        label: "YoY Growth in AI Workloads",
        value: "400%",
        delta: "+67% vs previous year"
      }
    },
    {
      id: "fig-market-share",
      title: "AI Platform Market Share",
      type: "chart",
      chartType: "pie", 
      table: {
        columns: ["Vendor", "Market Share", "Growth Rate"],
        rows: [
          ["AWS/Amazon", "28%", "+45%"],
          ["Microsoft Azure", "24%", "+52%"], 
          ["Google Cloud", "18%", "+38%"],
          ["IBM Watson", "12%", "+23%"],
          ["Others", "18%", "+31%"]
        ]
      }
    },
    {
      id: "tbl-vendor-analysis",
      title: "Leading AI Platform Vendor Analysis",
      type: "table",
      table: {
        columns: ["Vendor", "Strengths", "Market Focus", "2024 Revenue"],
        rows: [
          ["AWS", "Infrastructure scale, ML services breadth", "Enterprise cloud-native", "$8.2B"],
          ["Microsoft", "Enterprise integration, OpenAI partnership", "Office/productivity AI", "$6.8B"],
          ["Google", "Research leadership, TensorFlow ecosystem", "Developer tools, consumer", "$5.9B"],
          ["IBM", "Industry expertise, compliance focus", "Regulated industries", "$3.1B"]
        ]
      }
    },
    {
      id: "tbl-regulatory-comparison",
      title: "AI Regulatory Framework Comparison",
      type: "table",
      table: {
        columns: ["Region", "Status", "Key Requirements", "Compliance Timeline"],
        rows: [
          ["EU", "AI Act passed", "Risk assessment, documentation, auditing", "2025-2027"],
          ["US Federal", "Draft guidelines", "Sector-specific rules, transparency", "2024-2026"],
          ["California", "SB 1001 enacted", "Algorithmic accountability, bias testing", "2024"],
          ["China", "Multiple drafts", "Data localization, approval processes", "2024-2025"]
        ]
      }
    },
    {
      id: "quote-regulatory-expert",
      title: "Expert Analysis on Regulatory Impact",
      type: "quote",
      quote: {
        text: "The EU AI Act represents the first comprehensive attempt to regulate AI systems based on risk. While compliance costs will be significant, they will ultimately favor established players who can afford dedicated compliance infrastructure over smaller competitors.",
        speaker: "Dr. Sarah Chen, AI Policy Institute"
      }
    }
  ],
  sources: [
    {
      id: "src-fortune-survey",
      title: "Fortune 500 CTO AI Adoption Survey 2024",
      url: "https://fortune.com/ai-adoption-survey-2024",
      retrievedAt: "2024-03-15T10:30:00Z"
    },
    {
      id: "src-cloud-pricing",
      title: "Cloud Infrastructure Pricing Analysis Q1 2024", 
      url: "https://cloudcost.report/ai-pricing-trends-2024"
    },
    {
      id: "src-eu-ai-act",
      title: "EU Artificial Intelligence Act - Final Text",
      url: "https://eur-lex.europa.eu/eli/reg/2024/1689/oj",
      pages: "1-144"
    },
    {
      id: "src-market-research",
      title: "Enterprise AI Market Analysis 2024",
      url: "https://techresearch.com/enterprise-ai-2024"
    }
  ],
  footnotes: [
    {
      id: "fn-survey-methodology",
      text: "Survey conducted via structured interviews with 847 IT decision-makers at companies with >1000 employees, March 2024. Response rate: 23.4%. Margin of error: ±3.2% at 95% confidence level."
    },
    {
      id: "fn-adoption-data", 
      text: "Adoption defined as having at least one AI system in production use serving external customers or core business processes. Pilot projects and proof-of-concepts excluded from these metrics."
    }
  ],
  meta: {
    createdAt: "2024-03-20T15:45:00Z",
    author: "AI Research Division",
    sourceFile: "ai_market_deep_research.txt",
    tokens: 15680,
    models: ["claude-3-haiku", "claude-3.5-sonnet"]
  }
};