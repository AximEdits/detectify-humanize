
import React from 'react';

interface TextDisplayProps {
  text: string;
  highlightAI?: boolean;
  aiProbability?: number;
}

export const TextDisplay: React.FC<TextDisplayProps> = ({ 
  text, 
  highlightAI = false, 
  aiProbability = 0 
}) => {
  if (!highlightAI || !text) {
    return <div>{text}</div>;
  }

  // Use sentence-level highlighting based on AI probability
  const sentences = text.match(/[^.!?]+[.!?]+/g) || [text];
  
  return (
    <div>
      {sentences.map((sentence, index) => {
        // Create a sentence-specific confidence score with slight variation
        const sentenceScore = Math.min(
          100, 
          Math.max(0, aiProbability + (Math.random() * 20 - 10))
        );
        
        let highlightClass = '';
        if (sentenceScore >= 80) {
          highlightClass = 'bg-red-100';
        } else if (sentenceScore >= 50) {
          highlightClass = 'bg-amber-100';
        } else if (sentenceScore >= 30) {
          highlightClass = 'bg-green-100';
        }
        
        return (
          <span key={index} className={highlightClass}>
            {sentence}
          </span>
        );
      })}
    </div>
  );
};
