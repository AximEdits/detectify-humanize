
// This is a simplified simulation of text analysis
// In a real implementation, this would connect to ML models or APIs

export const analyzeText = async (text: string) => {
  // Simulate API request delay
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  // Calculate some basic metrics (this is just for demonstration)
  const wordCount = text.split(/\s+/).filter(Boolean).length;
  const sentenceCount = text.split(/[.!?]+/).filter(Boolean).length;
  const avgWordLength = text.length / wordCount;
  const uniqueWords = new Set(text.toLowerCase().match(/\b(\w+)\b/g)).size;
  const wordDiversity = uniqueWords / wordCount;
  
  // Generate a random score for demo purposes
  // In a real app, this would be based on sophisticated analysis
  const randomScore = Math.floor(Math.random() * 101);
  
  // Generate detection signals
  const detectionSignals = [
    {
      name: "Perplexity Score",
      score: Math.min(100, Math.max(0, randomScore - 10 + Math.floor(Math.random() * 20))),
      description: "Measures how predictable the text is. AI text tends to be more predictable."
    },
    {
      name: "Burstiness",
      score: Math.min(100, Math.max(0, randomScore - 15 + Math.floor(Math.random() * 30))),
      description: "Analyzes variations in sentence structure and complexity."
    },
    {
      name: "Pattern Recognition",
      score: Math.min(100, Math.max(0, randomScore - 5 + Math.floor(Math.random() * 10))),
      description: "Detects recurring patterns typical of AI-generated content."
    },
    {
      name: "Linguistic Diversity",
      score: Math.min(100, Math.max(0, randomScore - 20 + Math.floor(Math.random() * 40))),
      description: "Evaluates vocabulary richness and word choice variety."
    }
  ];
  
  // Create a simple "humanized" version for demo
  const humanizedText = createHumanizedVersion(text);
  
  return {
    aiProbability: randomScore,
    humanizedText,
    detectionSignals,
    // Additional metrics that could be included in a real implementation
    metrics: {
      wordCount,
      sentenceCount,
      avgWordLength,
      wordDiversity
    }
  };
};

const createHumanizedVersion = (text: string): string => {
  // This is a very simplified simulation of text humanization
  // In a real application, this would use sophisticated NLP techniques
  
  // For demo purposes, we'll just make some basic modifications
  let humanized = text;
  
  // Add some filler words
  humanized = humanized.replace(/\. /g, '. Actually, ');
  humanized = humanized.replace(/\? /g, '? Well, ');
  
  // Replace some words with synonyms (very basic example)
  humanized = humanized.replace(/important/g, 'crucial');
  humanized = humanized.replace(/good/g, 'great');
  humanized = humanized.replace(/bad/g, 'terrible');
  humanized = humanized.replace(/big/g, 'huge');
  
  // Add some "thinking" phrases
  if (humanized.length > 100) {
    const midPoint = Math.floor(humanized.length / 2);
    const insertPoint = humanized.indexOf('. ', midPoint) + 2;
    if (insertPoint > 2) {
      humanized = humanized.slice(0, insertPoint) + 
                  "I think this is really interesting. " + 
                  humanized.slice(insertPoint);
    }
  }
  
  return humanized;
};
