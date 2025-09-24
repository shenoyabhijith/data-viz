"use client";
import { useState, useCallback } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Upload, FileText, Zap, Clock, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function UploadInterface({ onReportCreated }: { onReportCreated?: (url: string) => void }) {
  const [isProcessing, setIsProcessing] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const { toast } = useToast();

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const droppedFile = e.dataTransfer.files[0];
      if (droppedFile.type === "text/plain" || droppedFile.name.endsWith(".txt")) {
        setFile(droppedFile);
      } else {
        toast({
          title: "Invalid file type",
          description: "Please upload a .txt file",
          variant: "destructive"
        });
      }
    }
  }, [toast]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!file) return;

    setIsProcessing(true);
    
    try {
      // Simulate API call - in real implementation, this would call your Python FastAPI
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      const mockReportId = `report-${Date.now()}`;
      const reportUrl = `/reports/${mockReportId}`;
      
      toast({
        title: "Report Generated Successfully!",
        description: "Your research has been processed into a comprehensive report.",
      });
      
      onReportCreated?.(reportUrl);
    } catch (error) {
      toast({
        title: "Processing Failed",
        description: "There was an error processing your research file. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
          <Zap className="w-8 h-8 text-primary" />
        </div>
        <h2 className="report-subtitle">Transform Research into Reports</h2>
        <p className="report-body text-lg max-w-2xl mx-auto">
          Upload your .txt research file and our AI system will generate a comprehensive, 
          magazine-style report with structured insights, exhibits, and citations.
        </p>
      </div>

      <Card className="p-8 max-w-2xl mx-auto">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <Label htmlFor="file-upload" className="block mb-3 font-medium">
              Research Document
            </Label>
            <div
              className={`
                relative border-2 border-dashed rounded-lg p-8 text-center transition-colors
                ${dragActive ? 'border-primary bg-primary/5' : 'border-gray-300'}
                ${file ? 'bg-green-50 border-green-300' : ''}
              `}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              <input
                id="file-upload"
                type="file"
                accept=".txt"
                onChange={(e) => setFile(e.target.files?.[0] || null)}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                disabled={isProcessing}
              />
              
              {file ? (
                <div className="space-y-2">
                  <CheckCircle className="w-8 h-8 text-green-600 mx-auto" />
                  <p className="font-medium text-green-700">{file.name}</p>
                  <p className="text-sm text-green-600">
                    {(file.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                </div>
              ) : (
                <div className="space-y-2">
                  <Upload className="w-8 h-8 text-gray-400 mx-auto" />
                  <p className="font-medium">Drop your .txt file here</p>
                  <p className="text-sm text-gray-500">or click to browse</p>
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="title">Report Title (Optional)</Label>
              <Input 
                id="title"
                name="title"
                placeholder="Custom title for your report"
                disabled={isProcessing}
              />
            </div>
            <div>
              <Label htmlFor="author">Author</Label>
              <Input 
                id="author"
                name="author"
                placeholder="Research Team"
                disabled={isProcessing}
              />
            </div>
          </div>

          <div>
            <Label htmlFor="notes">Processing Notes (Optional)</Label>
            <Textarea 
              id="notes"
              placeholder="Any specific instructions for report generation..."
              disabled={isProcessing}
              rows={3}
            />
          </div>

          <Button 
            type="submit" 
            disabled={!file || isProcessing}
            className="w-full h-12 text-lg"
          >
            {isProcessing ? (
              <>
                <Clock className="w-5 h-5 mr-2 animate-spin" />
                Processing Research...
              </>
            ) : (
              <>
                <FileText className="w-5 h-5 mr-2" />
                Generate Report
              </>
            )}
          </Button>
        </form>
      </Card>

      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6 text-center">
          <Upload className="w-8 h-8 text-primary mx-auto mb-3" />
          <h3 className="font-semibold mb-2">1. Upload Research</h3>
          <p className="report-caption">
            Upload your .txt research dump with findings, data, and sources
          </p>
        </Card>
        
        <Card className="p-6 text-center">
          <Zap className="w-8 h-8 text-primary mx-auto mb-3" />
          <h3 className="font-semibold mb-2">2. AI Processing</h3>
          <p className="report-caption">
            Our AI extracts insights, creates exhibits, and structures the narrative
          </p>
        </Card>
        
        <Card className="p-6 text-center">
          <FileText className="w-8 h-8 text-primary mx-auto mb-3" />
          <h3 className="font-semibold mb-2">3. Magazine Report</h3>
          <p className="report-caption">
            Get a polished, print-ready report with citations and appendices
          </p>
        </Card>
      </div>
    </div>
  );
}