import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Slider } from "@/components/ui/slider";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { 
  Info, 
  RotateCw, 
  AlertTriangle,
  CheckCircle2
} from "lucide-react";
import { analyzeText, humanizeText, getParagraphsWithScores, HumanizationOptions } from '@/utils/textAnalysis';
import { TextDisplay } from '@/components/TextDisplay';
import { ReadabilityMetrics } from '@/components/ReadabilityMetrics';
import { StyleAnalysis } from '@/components/StyleAnalysis';
import { useAuth } from '@/contexts/AuthContext';
import { useQueryClient } from '@tanstack/react-query';
import { useMutation } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";

const TextAnalyzer = () => {
  
  const [inputText, setInputText] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [humanizationStyle, setHumanizationStyle] = useState<HumanizationOptions['style']>('casual');
  const [humanizationIntensity, setHumanizationIntensity] = useState(50);
  const [isHumanizing, setIsHumanizing] = useState(false);
  const [preserveVoice, setPreserveVoice] = useState(true);
  const [targetHighDetection, setTargetHighDetection] = useState(false);
  const [paragraphs, setParagraphs] = useState<string[]>([]);
  const [paragraphScores, setParagraphScores] = useState<number[]>([]);
  const [selectedParagraphs, setSelectedParagraphs] = useState<number[]>([]);
  const [analysisResults, setAnalysisResults] = useState<null | {
    aiProbability: number;
    humanizedText: string;
    detectionSignals: {
      name: string;
      score: number;
      description: string;
      confidence: number;
      weight: number;
    }[];
    modelIdentification?: {
      model: string;
      confidence: number;
    } | null;
    metrics?: {
      wordCount: number;
      sentenceCount: number;
      avgWordLength: number;
      wordDiversity: number;
    };
    analysisConfidence?: number;
  }>(null);

  const { user } = useAuth();
  const queryClient = useQueryClient();
  const { toast } = useToast();

  

  const saveDocument = useMutation({
    mutationFn: async () => {
      if (!user?.id || !inputText || !analysisResults) return;
      
      const { error } = await supabase
        .from('documents')
        .insert([{
          title: inputText.substring(0, 50) + '...',
          content: inputText,
          user_id: user.id,
          humanized_content: analysisResults.humanizedText,
          ai_score: analysisResults.aiProbability,
          character_count: inputText.length
        }]);
      
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['documents'] });
      toast({
        title: "Document saved",
        description: "Your document has been saved successfully."
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to save document. Please try again.",
        variant: "destructive"
      });
    }
  });

  

  const handleAnalyzeClick = async () => {
    if (!inputText.trim()) return;
    
    setIsAnalyzing(true);
    
    try {
      const results = await analyzeText(inputText);
      setAnalysisResults(results);
      
      const { paragraphs: textParagraphs, scores, highestDetectionParagraphs } = getParagraphsWithScores(inputText);
      setParagraphs(textParagraphs);
      setParagraphScores(scores);
      setSelectedParagraphs(highestDetectionParagraphs);
    } catch (error) {
      console.error('Analysis error:', error);
      toast({
        title: "Analysis Error",
        description: "Failed to analyze text. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleHumanizeClick = async () => {
    if (!inputText.trim()) return;
    
    setIsHumanizing(true);
    
    try {
      const options: Partial<HumanizationOptions> = {
        style: humanizationStyle,
        intensity: humanizationIntensity,
        preserveVoice,
        targetHighDetection,
        paragraphSelections: targetHighDetection ? undefined : selectedParagraphs.length > 0 ? selectedParagraphs : undefined
      };
      
      const humanized = await humanizeText(inputText, options);
      
      if (analysisResults) {
        setAnalysisResults({
          ...analysisResults,
          humanizedText: humanized
        });
      }
    } catch (error) {
      console.error('Humanization error:', error);
      toast({
        title: "Humanization Error",
        description: "Failed to humanize text. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsHumanizing(false);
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

  const getConfidenceLabel = (score: number) => {
    if (score >= 80) return 'High AI Confidence';
    if (score >= 50) return 'Medium AI Confidence';
    return 'Low AI Confidence';
  };

  const getConfidenceDescription = (score: number) => {
    if (score >= 80) return 'This text has a high probability of being AI-generated. Multiple indicators point to non-human authorship.';
    if (score >= 50) return 'This text has some characteristics of AI generation, but also contains human-like elements.';
    return 'This text is likely human-written or has been extensively edited by a human.';
  };

  const renderConfidenceBadge = (confidence: number) => {
    let color = 'bg-yellow-100 text-yellow-800';
    let label = 'Medium';
    
    if (confidence >= 85) {
      color = 'bg-green-100 text-green-800';
      label = 'High';
    } else if (confidence < 70) {
      color = 'bg-red-100 text-red-800';
      label = 'Low';
    }
    
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${color}`}>
        {label} confidence ({Math.round(confidence)}%)
      </span>
    );
  };

  const renderParagraphSelection = () => {
    if (paragraphs.length <= 1) return null;
    
    return (
      <div className="space-y-2 mt-4 border-t pt-4">
        <div className="flex justify-between items-center">
          <h4 className="text-sm font-medium">Paragraph Selection</h4>
          <div className="flex items-center gap-1">
            <Checkbox 
              id="target-high-detection"
              checked={targetHighDetection}
              onCheckedChange={(checked) => {
                setTargetHighDetection(checked === true);
              }}
            />
            <label 
              htmlFor="target-high-detection" 
              className="text-sm cursor-pointer"
            >
              Auto-target high AI sections
            </label>
          </div>
        </div>
        
        {!targetHighDetection && (
          <div className="space-y-2 max-h-40 overflow-y-auto pr-2">
            {paragraphs.map((paragraph, index) => (
              <div key={index} className="flex items-start gap-2">
                <Checkbox 
                  id={`paragraph-${index}`}
                  checked={selectedParagraphs.includes(index)}
                  onCheckedChange={(checked) => {
                    if (checked) {
                      setSelectedParagraphs([...selectedParagraphs, index]);
                    } else {
                      setSelectedParagraphs(selectedParagraphs.filter(i => i !== index));
                    }
                  }}
                  className="mt-1"
                />
                <div>
                  <label 
                    htmlFor={`paragraph-${index}`} 
                    className="text-xs line-clamp-1 cursor-pointer"
                  >
                    {paragraph.substring(0, 40)}...
                  </label>
                  <div className="flex items-center gap-1 mt-1">
                    <Progress 
                      value={paragraphScores[index]} 
                      className="h-1 w-16 rounded-full bg-gray-200"
                      indicatorClassName={`rounded-full ${getProgressColor(paragraphScores[index])}`}
                    />
                    <span className={`text-xs ${getScoreColor(paragraphScores[index])}`}>
                      {Math.round(paragraphScores[index])}% AI
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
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
            <div className="flex justify-end gap-2">
              {user && analysisResults && (
                <Button
                  onClick={() => saveDocument.mutate()}
                  variant="outline"
                  className="mr-2"
                >
                  Save Document
                </Button>
              )}
              <Button 
                onClick={handleAnalyzeClick} 
                disabled={!inputText.trim() || isAnalyzing}
                className="gradient-bg"
              >
                {isAnalyzing ? (
                  <>
                    <RotateCw className="mr-2 h-4 w-4 animate-spin" />
                    Analyzing...
                  </>
                ) : "Analyze Text"}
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
                  {analysisResults.analysisConfidence && (
                    <div className="mt-2 flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        <InfoIcon className="h-4 w-4 text-muted-foreground" />
                        <span className="text-xs text-muted-foreground">Analysis confidence:</span>
                      </div>
                      <div>
                        {renderConfidenceBadge(analysisResults.analysisConfidence)}
                      </div>
                    </div>
                  )}
                </CardHeader>
                <CardContent className="p-6 space-y-6">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm items-center">
                      <span>Human-Written</span>
                      <div className="flex items-center">
                        <span>AI-Generated</span>
                        <Popover>
                          <PopoverTrigger asChild>
                            <Button variant="ghost" size="sm" className="h-6 w-6 p-0 ml-1">
                              <Info className="h-4 w-4" />
                              <span className="sr-only">Info</span>
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className="w-80">
                            <div className="space-y-2">
                              <h4 className="font-medium">{getConfidenceLabel(analysisResults.aiProbability)}</h4>
                              <p className="text-sm text-muted-foreground">
                                {getConfidenceDescription(analysisResults.aiProbability)}
                              </p>
                            </div>
                          </PopoverContent>
                        </Popover>
                      </div>
                    </div>
                    <Progress 
                      value={analysisResults.aiProbability} 
                      className="h-3 rounded-full bg-gray-200"
                      indicatorClassName={`rounded-full ${getProgressColor(analysisResults.aiProbability)}`}
                    />
                  </div>

                  {analysisResults.modelIdentification && (
                    <div className="p-3 bg-slate-50 rounded-md border border-slate-200">
                      <div className="flex items-center justify-between">
                        <div className="font-medium">Detected AI Model:</div>
                        <Badge variant="outline" className="font-mono">
                          {analysisResults.modelIdentification.model}
                        </Badge>
                      </div>
                      <div className="text-xs text-muted-foreground mt-1">
                        Model confidence: {Math.round(analysisResults.modelIdentification.confidence)}%
                      </div>
                    </div>
                  )}

                  <Tabs defaultValue="detection" className="w-full">
                    <TabsList className="grid grid-cols-4">
                      <TabsTrigger value="detection">Detection</TabsTrigger>
                      <TabsTrigger value="humanize">Humanize</TabsTrigger>
                      <TabsTrigger value="readability">Readability</TabsTrigger>
                      <TabsTrigger value="style">Style</TabsTrigger>
                    </TabsList>
                    
                    <TabsContent value="detection" className="pt-4">
                      <div className="space-y-4">
                        {analysisResults.detectionSignals.map((signal, index) => (
                          <div key={index} className="space-y-1">
                            <div className="flex justify-between text-sm">
                              <div className="flex items-center gap-2">
                                <span className="font-medium">{signal.name}</span>
                                {signal.confidence && (
                                  <div className="text-xs text-gray-500">
                                    {renderConfidenceBadge(signal.confidence * 100)}
                                  </div>
                                )}
                              </div>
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
                    
                    <TabsContent value="humanize" className="pt-4">
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <label className="text-sm font-medium">Humanization Style</label>
                          <Select
                            value={humanizationStyle}
                            onValueChange={(value: HumanizationOptions['style']) => setHumanizationStyle(value)}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select style" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="casual">Casual Conversation</SelectItem>
                              <SelectItem value="professional">Professional Business</SelectItem>
                              <SelectItem value="academic">Academic/Scholarly</SelectItem>
                              <SelectItem value="creative">Creative Writing</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        
                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <label className="text-sm font-medium">Intensity</label>
                            <span className="text-sm text-gray-500">{humanizationIntensity}%</span>
                          </div>
                          <Slider
                            value={[humanizationIntensity]}
                            min={10}
                            max={100}
                            step={10}
                            onValueChange={(value) => setHumanizationIntensity(value[0])}
                            className="py-2"
                          />
                          <div className="flex justify-between text-xs text-gray-500">
                            <span>Subtle</span>
                            <span>Comprehensive</span>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          <Checkbox 
                            id="preserve-voice"
                            checked={preserveVoice}
                            onCheckedChange={(checked) => setPreserveVoice(checked === true)}
                          />
                          <label
                            htmlFor="preserve-voice"
                            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                          >
                            Preserve author's voice
                          </label>
                        </div>
                        
                        {renderParagraphSelection()}
                        
                        <Button 
                          onClick={handleHumanizeClick} 
                          disabled={isHumanizing} 
                          className="w-full gradient-bg"
                        >
                          {isHumanizing ? (
                            <>
                              <RotateCw className="mr-2 h-4 w-4 animate-spin" />
                              Humanizing...
                            </>
                          ) : "Apply Humanization"}
                        </Button>
                        
                        <div className="grid grid-cols-2 gap-2 pt-2">
                          <div className="space-y-1">
                            <h4 className="text-sm font-medium">Original</h4>
                            <div className="p-2 bg-gray-50 rounded-md text-sm h-24 overflow-y-auto border border-gray-200">
                              <TextDisplay text={inputText} highlightAI={true} aiProbability={analysisResults.aiProbability} />
                            </div>
                          </div>
                          <div className="space-y-1">
                            <h4 className="text-sm font-medium">Humanized</h4>
                            <div className="p-2 bg-gray-50 rounded-md text-sm h-24 overflow-y-auto border border-gray-200">
                              {analysisResults.humanizedText}
                            </div>
                          </div>
                        </div>
                        <Button variant="outline" size="sm" className="w-full"
                          onClick={() => {
                            navigator.clipboard.writeText(analysisResults.humanizedText);
                            toast({
                              title: "Copied to clipboard",
                              description: "Humanized text has been copied to your clipboard."
                            });
                          }}
                        >
                          Copy Humanized Text
                        </Button>
                      </div>
                    </TabsContent>
                    
                    <TabsContent value="readability" className="pt-4">
                      {analysisResults.metrics && (
                        <ReadabilityMetrics metrics={analysisResults.metrics} />
                      )}
                    </TabsContent>
                    
                    <TabsContent value="style" className="pt-4">
                      <StyleAnalysis text={inputText} />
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

const InfoIcon = ({ className }: { className?: string }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="16" x2="12" y2="12" />
      <line x1="12" y1="8" x2="12.01" y2="8" />
    </svg>
  );
};

export default TextAnalyzer;
