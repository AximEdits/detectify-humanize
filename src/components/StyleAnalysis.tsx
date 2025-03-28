
import React, { useMemo } from 'react';
import { Progress } from "@/components/ui/progress";

interface StyleAnalysisProps {
  text: string;
}

export const StyleAnalysis: React.FC<StyleAnalysisProps> = ({ text }) => {
  const styleMetrics = useMemo(() => {
    if (!text) return null;
    
    const words = text.toLowerCase().match(/\b(\w+)\b/g) || [];
    const sentences = text.match(/[^.!?]+[.!?]+/g) || [];
    
    // Check for passive voice (simplified detection)
    const passiveVoiceRegex = /\b(am|is|are|was|were|be|being|been)\s+(\w+ed|built|written|done|said|made|gone)\b/gi;
    const passiveMatches = text.match(passiveVoiceRegex) || [];
    const passiveRatio = passiveMatches.length / sentences.length;
    
    // Check for filler words
    const fillerWords = ['actually', 'basically', 'literally', 'really', 'very', 'quite', 'simply', 'just', 'so', 'that', 'totally', 'honestly'];
    const fillerCount = words.filter(word => fillerWords.includes(word)).length;
    const fillerRatio = fillerCount / words.length;
    
    // Check for adverbs (simplified)
    const adverbRegex = /\w+ly\b/g;
    const adverbMatches = text.match(adverbRegex) || [];
    const adverbRatio = adverbMatches.length / words.length;
    
    // Check for clichés (extremely simplified)
    const cliches = [
      'at the end of the day', 'think outside the box', 'touch base', 
      'circle back', 'low hanging fruit', 'moving forward', 'paradigm shift'
    ];
    let clicheCount = 0;
    cliches.forEach(cliche => {
      const regex = new RegExp(cliche, 'gi');
      const matches = text.match(regex) || [];
      clicheCount += matches.length;
    });
    
    return {
      passiveVoice: Math.min(100, Math.round(passiveRatio * 300)), // Scale for visualization
      fillerWords: Math.min(100, Math.round(fillerRatio * 500)),
      adverbs: Math.min(100, Math.round(adverbRatio * 400)),
      cliches: Math.min(100, clicheCount * 20)
    };
  }, [text]);
  
  if (!styleMetrics) return <div>No text to analyze</div>;

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="font-medium">Passive Voice</span>
          <span>{styleMetrics.passiveVoice}%</span>
        </div>
        <Progress 
          value={styleMetrics.passiveVoice} 
          className="h-2 rounded-full bg-gray-200"
          indicatorClassName={`rounded-full ${styleMetrics.passiveVoice > 40 ? 'bg-amber-500' : 'bg-green-500'}`}
        />
        <p className="text-xs text-gray-500">
          {styleMetrics.passiveVoice > 40 ? 
            "High use of passive voice. Consider using more active voice for clarity." : 
            "Good balance of active and passive voice."}
        </p>
      </div>
      
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="font-medium">Filler Words</span>
          <span>{styleMetrics.fillerWords}%</span>
        </div>
        <Progress 
          value={styleMetrics.fillerWords} 
          className="h-2 rounded-full bg-gray-200" 
          indicatorClassName={`rounded-full ${styleMetrics.fillerWords > 30 ? 'bg-amber-500' : 'bg-green-500'}`}
        />
        <p className="text-xs text-gray-500">
          {styleMetrics.fillerWords > 30 ? 
            "High use of filler words. Try removing unnecessary modifiers." : 
            "Good control of filler words, keeping the text concise."}
        </p>
      </div>
      
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="font-medium">Adverb Usage</span>
          <span>{styleMetrics.adverbs}%</span>
        </div>
        <Progress 
          value={styleMetrics.adverbs} 
          className="h-2 rounded-full bg-gray-200"
          indicatorClassName={`rounded-full ${styleMetrics.adverbs > 25 ? 'bg-amber-500' : 'bg-green-500'}`}
        />
        <p className="text-xs text-gray-500">
          {styleMetrics.adverbs > 25 ? 
            "High use of adverbs. Consider using stronger verbs instead." : 
            "Good control of adverbs, showing strong verb choices."}
        </p>
      </div>
      
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="font-medium">Clichés & Jargon</span>
          <span>{styleMetrics.cliches}%</span>
        </div>
        <Progress 
          value={styleMetrics.cliches} 
          className="h-2 rounded-full bg-gray-200"
          indicatorClassName={`rounded-full ${styleMetrics.cliches > 20 ? 'bg-amber-500' : 'bg-green-500'}`}
        />
        <p className="text-xs text-gray-500">
          {styleMetrics.cliches > 20 ? 
            "Some clichés or overused phrases detected. Consider more original phrasing." : 
            "Good originality in phrasing, avoiding common clichés."}
        </p>
      </div>
    </div>
  );
};
