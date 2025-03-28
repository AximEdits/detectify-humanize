
import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { analyzeText } from '@/utils/textAnalysis';

const TextAnalyzer = () => {
  const [inputText, setInputText] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResults, setAnalysisResults] = useState<null | {
    aiProbability: number;
    humanizedText: string;
    detectionSignals: {
      name: string;
      score: number;
      description: string;
    }[];
  }>(null);

  const handleAnalyzeClick = async () => {
    if (!inputText.trim()) return;
    
    setIsAnalyzing(true);
    
    try {
      // Simulate analysis delay
      const results = await analyzeText(inputText);
      setAnalysisResults(results);
    } catch (error) {
      console.error('Analysis error:', error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-red-500';
    if (score >= 50) return 'text-amber-500';
    return 'text-green-500';
  };

  const getProgressColor = (score: number) => {
    if (score >= 80) return 'bg-red-500';
    if (score >= 50) return 'bg-amber-500';
    return 'bg-green-500';
  };

  return (
    <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-b from-white to-blue-50">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center space-y-4 text-center mb-8">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              Try Our <span className="gradient-text">AI Detection</span> Tool
            </h2>
            <p className="mx-auto max-w-[700px] text-authormark-gray-500 md:text-xl">
              Paste your text below to analyze it for AI-generated content and see our humanization recommendations.
            </p>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_400px] max-w-6xl mx-auto">
          <div className="space-y-4">
            <Textarea
              placeholder="Paste your text here to check if it was written by AI or a human..."
              className="min-h-[300px] p-4 text-base"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
            />
            <div className="flex justify-end">
              <Button 
                onClick={handleAnalyzeClick} 
                disabled={!inputText.trim() || isAnalyzing}
                className="gradient-bg"
              >
                {isAnalyzing ? "Analyzing..." : "Analyze Text"}
              </Button>
            </div>
          </div>

          <div>
            {!analysisResults && !isAnalyzing ? (
              <Card className="border-dashed border-2 h-full flex flex-col justify-center">
                <CardContent className="p-6 text-center">
                  <div className="rounded-full w-16 h-16 bg-blue-100 flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-authormark-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-medium text-authormark-gray-800 mb-2">Results will appear here</h3>
                  <p className="text-authormark-gray-500">Paste your text and click "Analyze Text" to get started</p>
                </CardContent>
              </Card>
            ) : isAnalyzing ? (
              <Card className="h-full flex flex-col justify-center">
                <CardContent className="p-6 text-center">
                  <div className="animate-pulse space-y-6">
                    <div className="h-4 bg-slate-200 rounded"></div>
                    <div className="space-y-3">
                      <div className="grid grid-cols-3 gap-4">
                        <div className="h-2 bg-slate-200 rounded col-span-2"></div>
                        <div className="h-2 bg-slate-200 rounded col-span-1"></div>
                      </div>
                      <div className="h-2 bg-slate-200 rounded"></div>
                    </div>
                    <div className="h-24 bg-slate-200 rounded"></div>
                    <div className="h-8 bg-slate-200 rounded w-40 mx-auto"></div>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card className="h-full">
                <CardHeader>
                  <CardTitle className="flex justify-between items-center">
                    <span>Analysis Results</span>
                    <span className={`text-xl font-bold ${getScoreColor(analysisResults.aiProbability)}`}>
                      {analysisResults.aiProbability}% AI
                    </span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6 space-y-6">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Human-Written</span>
                      <span>AI-Generated</span>
                    </div>
                    <Progress 
                      value={analysisResults.aiProbability} 
                      className="h-3 rounded-full bg-gray-200"
                      indicatorClassName={`rounded-full ${getProgressColor(analysisResults.aiProbability)}`}
                    />
                  </div>

                  <Tabs defaultValue="signals" className="w-full">
                    <TabsList className="grid grid-cols-2">
                      <TabsTrigger value="signals">Detection Signals</TabsTrigger>
                      <TabsTrigger value="humanized">Humanized Text</TabsTrigger>
                    </TabsList>
                    <TabsContent value="signals" className="pt-4">
                      <div className="space-y-4">
                        {analysisResults.detectionSignals.map((signal, index) => (
                          <div key={index} className="space-y-1">
                            <div className="flex justify-between text-sm">
                              <span className="font-medium">{signal.name}</span>
                              <span className={getScoreColor(signal.score)}>{signal.score}%</span>
                            </div>
                            <Progress 
                              value={signal.score} 
                              className="h-2 rounded-full bg-gray-200"
                              indicatorClassName={`rounded-full ${getProgressColor(signal.score)}`}
                            />
                            <p className="text-xs text-gray-500 pt-1">{signal.description}</p>
                          </div>
                        ))}
                      </div>
                    </TabsContent>
                    <TabsContent value="humanized" className="pt-4">
                      <div className="p-3 bg-gray-50 rounded-md text-sm max-h-[300px] overflow-y-auto">
                        {analysisResults.humanizedText}
                      </div>
                      <Button className="w-full mt-4">Copy Humanized Text</Button>
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TextAnalyzer;
