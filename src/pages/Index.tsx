import { UploadInterface } from "@/components/UploadInterface";
import { ReportMagazine } from "@/components/ReportMagazine";
import { mockReport } from "@/data/mockReport";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { FileText, Zap, BarChart3, BookOpen } from "lucide-react";
import { useState } from "react";

const Index = () => {
  const [showDemo, setShowDemo] = useState(false);
  const [reportUrl, setReportUrl] = useState<string | null>(null);

  if (showDemo) {
    return (
      <div className="min-h-screen bg-background">
        <div className="report-container py-8">
          <div className="flex items-center justify-between mb-8">
            <Button 
              variant="outline" 
              onClick={() => setShowDemo(false)}
              className="no-print"
            >
              ← Back to Upload
            </Button>
            <div className="flex gap-3 no-print">
              <Button variant="outline" onClick={() => window.print()}>
                Print Report
              </Button>
            </div>
          </div>
        </div>
        <ReportMagazine story={mockReport} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Hero Section */}
      <section className="py-20">
        <div className="report-container text-center">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary font-medium text-sm mb-6">
              <Zap className="w-4 h-4" />
              AI Research-to-Report System
            </div>
            
            <h1 className="report-title">
              Transform Research Dumps into 
              <span className="text-primary block mt-2">Magazine-Quality Reports</span>
            </h1>
            
            <p className="report-body text-xl max-w-3xl mx-auto leading-relaxed">
              Upload your plain text research and our AI system generates comprehensive, 
              structured reports with insights, exhibits, citations, and scenarios. 
              Built for analysts, researchers, and strategic teams.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
              <Button 
                size="lg" 
                className="h-12 px-8 text-lg"
                onClick={() => document.getElementById('upload-section')?.scrollIntoView({ behavior: 'smooth' })}
              >
                <FileText className="w-5 h-5 mr-2" />
                Start Upload
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="h-12 px-8 text-lg"
                onClick={() => setShowDemo(true)}
              >
                <BookOpen className="w-5 h-5 mr-2" />
                View Demo Report
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 bg-white">
        <div className="report-container">
          <div className="text-center mb-12">
            <h2 className="report-subtitle mb-4">Enterprise-Grade Report Generation</h2>
            <p className="report-body max-w-2xl mx-auto">
              Powered by advanced language models and structured data extraction
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="p-6 text-center">
              <FileText className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="report-heading text-lg mb-2">Structured Analysis</h3>
              <p className="report-caption">
                AI extracts key claims, evidence, and insights from unstructured text
              </p>
            </Card>

            <Card className="p-6 text-center">
              <BarChart3 className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="report-heading text-lg mb-2">Data Visualization</h3>
              <p className="report-caption">
                Automatically generates charts, tables, and statistical exhibits
              </p>
            </Card>

            <Card className="p-6 text-center">
              <BookOpen className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="report-heading text-lg mb-2">Magazine Layout</h3>
              <p className="report-caption">
                Beautiful typography and layout optimized for reading and printing
              </p>
            </Card>

            <Card className="p-6 text-center">
              <Zap className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="report-heading text-lg mb-2">Scenario Modeling</h3>
              <p className="report-caption">
                Base, bull, and bear case scenarios with quantified outcomes
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Upload Section */}
      <section id="upload-section" className="py-16">
        <div className="report-container">
          <UploadInterface onReportCreated={setReportUrl} />
        </div>
      </section>

      {/* Sample Output */}
      <section className="py-16 bg-white">
        <div className="report-container">
          <div className="text-center mb-12">
            <h2 className="report-subtitle mb-4">Sample Output</h2>
            <p className="report-body max-w-2xl mx-auto">
              See what your research becomes - structured insights with professional formatting
            </p>
          </div>

          <Card className="p-8 max-w-4xl mx-auto">
            <div className="space-y-6">
              <div className="border-b pb-4">
                <h3 className="report-heading mb-2">Enterprise AI Market Analysis 2024-2026</h3>
                <p className="report-caption">Generated from 47-page research document</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                <div>
                  <div className="text-3xl font-bold text-primary mb-1">3</div>
                  <div className="report-caption">Chapters</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary mb-1">7</div>
                  <div className="report-caption">Key Claims</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary mb-1">9</div>
                  <div className="report-caption">Exhibits</div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-semibold mb-2">Executive Summary</h4>
                  <ul className="space-y-1 text-sm">
                    <li>• Enterprise AI market expected to reach $190B by 2026, representing 43% CAGR growth</li>
                    <li>• Generative AI adoption accelerating across industries, with 67% of Fortune 500 companies piloting</li>
                    <li>• Three scenarios modeled: Base case (+40% CAGR), Bull case (+55% CAGR), Bear case (+28% CAGR)</li>
                  </ul>
                </div>
              </div>

              <Button 
                onClick={() => setShowDemo(true)}
                className="w-full h-12"
              >
                View Full Report
              </Button>
            </div>
          </Card>
        </div>
      </section>

      {/* Architecture Note */}
      <section className="py-12 bg-gray-50">
        <div className="report-container">
          <Card className="p-6 max-w-3xl mx-auto">
            <div className="space-y-4">
              <h3 className="report-heading">System Architecture</h3>
              <p className="report-body text-sm leading-relaxed">
                This frontend connects to a Python FastAPI backend that processes .txt files using AWS Bedrock models. 
                The system performs structured extraction, narrative synthesis, and stores reports as JSON in S3. 
                Reports are rendered client-side with no LLM-generated JSX for security.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-2 py-1 bg-primary/10 text-primary text-xs rounded">React/TypeScript</span>
                <span className="px-2 py-1 bg-primary/10 text-primary text-xs rounded">FastAPI</span>
                <span className="px-2 py-1 bg-primary/10 text-primary text-xs rounded">AWS Bedrock</span>
                <span className="px-2 py-1 bg-primary/10 text-primary text-xs rounded">S3 Storage</span>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Index;
