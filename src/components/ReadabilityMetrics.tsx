
import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

interface ReadabilityMetricsProps {
  metrics: {
    wordCount: number;
    sentenceCount: number;
    avgWordLength: number;
    wordDiversity: number;
  };
}

export const ReadabilityMetrics: React.FC<ReadabilityMetricsProps> = ({ metrics }) => {
  // Calculate Flesch-Kincaid Grade Level (simplified)
  const fleschKincaid = Math.round(0.39 * (metrics.wordCount / metrics.sentenceCount) + 
                                    11.8 * metrics.avgWordLength - 15.59);
  
  // Calculate reading time (average 200 words per minute)
  const readingTime = Math.max(1, Math.round(metrics.wordCount / 200));
  
  const getDiversityLevel = (score: number) => {
    if (score > 0.7) return "Excellent";
    if (score > 0.5) return "Good";
    if (score > 0.3) return "Average";
    return "Basic";
  };
  
  const getReadabilityColor = (grade: number) => {
    if (grade <= 6) return "bg-green-500"; // Easy
    if (grade <= 10) return "bg-blue-500"; // Average
    if (grade <= 14) return "bg-amber-500"; // Difficult
    return "bg-red-500"; // Very difficult
  };
  
  const getReadabilityDescription = (grade: number) => {
    if (grade <= 6) return "Easy to read (Elementary)";
    if (grade <= 10) return "Average difficulty (High School)";
    if (grade <= 14) return "Difficult (College)";
    return "Very difficult (Graduate level)";
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-2">
        <Card>
          <CardContent className="p-4">
            <div className="text-xs text-gray-500">Word Count</div>
            <div className="text-2xl font-bold">{metrics.wordCount}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-xs text-gray-500">Reading Time</div>
            <div className="text-2xl font-bold">{readingTime} min</div>
          </CardContent>
        </Card>
      </div>
      
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="font-medium">Readability</span>
          <span>{getReadabilityDescription(fleschKincaid)}</span>
        </div>
        <Progress 
          value={Math.min(100, (fleschKincaid / 20) * 100)} 
          className="h-2 rounded-full bg-gray-200"
          indicatorClassName={`rounded-full ${getReadabilityColor(fleschKincaid)}`}
        />
        <p className="text-xs text-gray-500">
          Text is written at approximately grade level {fleschKincaid}
        </p>
      </div>
      
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="font-medium">Vocabulary Diversity</span>
          <span>{getDiversityLevel(metrics.wordDiversity)}</span>
        </div>
        <Progress 
          value={metrics.wordDiversity * 100} 
          className="h-2 rounded-full bg-gray-200"
          indicatorClassName="rounded-full bg-blue-500"
        />
        <p className="text-xs text-gray-500">
          {metrics.wordDiversity < 0.4 ? 
            "Limited vocabulary range. Consider using more diverse word choices." : 
            "Good vocabulary diversity showing natural language patterns."}
        </p>
      </div>
      
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="font-medium">Sentence Length</span>
          <span>{Math.round(metrics.wordCount / metrics.sentenceCount)} words/sentence</span>
        </div>
        <Progress 
          value={Math.min(100, (metrics.wordCount / metrics.sentenceCount) * 5)} 
          className="h-2 rounded-full bg-gray-200"
          indicatorClassName="rounded-full bg-blue-500"
        />
        <p className="text-xs text-gray-500">
          {metrics.wordCount / metrics.sentenceCount > 25 ? 
            "Long sentences may reduce readability. Consider breaking up some sentences." : 
            "Good sentence length for readability."}
        </p>
      </div>
    </div>
  );
};
