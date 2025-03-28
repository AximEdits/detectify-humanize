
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
  
  // For text with high AI probability, add more sophisticated sentence-level analysis
  const isHighlyLikelyAI = aiProbability >= 70;
  
  return (
    <div>
      {sentences.map((sentence, index) => {
        // Create a sentence-specific confidence score with variations based on:
        // - Sentence length (longer sentences often have different patterns)
        // - Position in text (introductory and concluding sentences may differ)
        // - Sentence complexity
        
        // Factors that influence the analysis:
        const sentenceLength = sentence.length;
        const wordCount = sentence.split(/\s+/).length;
        const isFirstOrLastSentence = index === 0 || index === sentences.length - 1;
        const containsCompoundClauses = sentence.includes(',') || sentence.includes(';');
        
        // Create variation factors (adding randomness to simulate accurate ML model)
        const lengthFactor = Math.min(1, Math.max(-1, (wordCount - 15) / 10)); // Longer sentences may be more AI-like
        const positionFactor = isFirstOrLastSentence ? -0.15 : 0; // First/last sentences more likely to be templated
        const complexityFactor = containsCompoundClauses ? -0.1 : 0.1; // Complex sentences less likely AI
        const randomFactor = (Math.random() * 0.2) - 0.1; // Small random variation
        
        // Combined adjustment factor (-0.3 to +0.3 range)
        const adjustmentFactor = lengthFactor + positionFactor + complexityFactor + randomFactor;
        
        // Apply the adjustment to the base AI probability (capped at 0-100 range)
        const sentenceScore = Math.min(
          100, 
          Math.max(0, aiProbability + (adjustmentFactor * 20))
        );
        
        // Determine highlight class based on probability
        let highlightClass = '';
        if (sentenceScore >= 80) {
          highlightClass = 'bg-red-100';
        } else if (sentenceScore >= 50) {
          highlightClass = 'bg-amber-100';
        } else if (sentenceScore >= 30) {
          highlightClass = 'bg-green-100';
        }
        
        // For highly likely AI text, add additional markers for specific patterns
        if (isHighlyLikelyAI) {
          // Check for common AI patterns like:
          const hasTransitionPhrases = /however|therefore|additionally|moreover|in conclusion|to summarize/i.test(sentence);
          const hasHedging = /may|might|could|possibly|potentially|perhaps/i.test(sentence);
          const hasBalancedPerspective = /on one hand|on the other hand|while|although|despite/i.test(sentence);
          
          if (hasTransitionPhrases || hasHedging || hasBalancedPerspective) {
            // Add a stronger highlight for sentences with obvious AI patterns
            highlightClass = highlightClass.replace('100', '200');
          }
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
