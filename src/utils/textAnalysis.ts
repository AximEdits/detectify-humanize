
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
  
  // Generate detection signals with more detailed explanations
  const detectionSignals = [
    {
      name: "Perplexity Score",
      score: Math.min(100, Math.max(0, randomScore - 10 + Math.floor(Math.random() * 20))),
      description: "Measures how predictable the text is. AI text tends to be more predictable and has lower perplexity."
    },
    {
      name: "Burstiness",
      score: Math.min(100, Math.max(0, randomScore - 15 + Math.floor(Math.random() * 30))),
      description: "Analyzes variations in sentence structure and complexity. Human writing is more 'bursty' with varied patterns."
    },
    {
      name: "Pattern Recognition",
      score: Math.min(100, Math.max(0, randomScore - 5 + Math.floor(Math.random() * 10))),
      description: "Detects recurring patterns typical of AI-generated content, including phrase repetition and structure."
    },
    {
      name: "Linguistic Diversity",
      score: Math.min(100, Math.max(0, randomScore - 20 + Math.floor(Math.random() * 40))),
      description: "Evaluates vocabulary richness and word choice variety. AI often uses more limited vocabulary patterns."
    },
    {
      name: "Contextual Coherence",
      score: Math.min(100, Math.max(0, randomScore - 12 + Math.floor(Math.random() * 25))),
      description: "Assesses how well the content maintains context and logical connections between ideas."
    },
    {
      name: "Statistical Analysis",
      score: Math.min(100, Math.max(0, randomScore - 8 + Math.floor(Math.random() * 15))),
      description: "Uses statistical models to compare patterns with known AI text distributions."
    }
  ];
  
  // Create a simple "humanized" version for demo
  const humanizedText = createHumanizedVersion(text);
  
  return {
    aiProbability: randomScore,
    humanizedText,
    detectionSignals,
    // Additional metrics
    metrics: {
      wordCount,
      sentenceCount,
      avgWordLength,
      wordDiversity
    }
  };
};

export const humanizeText = async (
  text: string, 
  style: string = 'casual', 
  intensity: number = 50
) => {
  // Simulate API request delay
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  // This is a very simplified simulation of text humanization
  // In a real application, this would use sophisticated NLP techniques
  let humanized = text;
  
  // Apply style
  if (style === 'casual') {
    humanized = applyCasualStyle(humanized, intensity);
  } else if (style === 'professional') {
    humanized = applyProfessionalStyle(humanized, intensity);
  } else if (style === 'academic') {
    humanized = applyAcademicStyle(humanized, intensity);
  }
  
  return humanized;
};

const createHumanizedVersion = (text: string): string => {
  // Default humanization (casual style)
  return applyCasualStyle(text, 50);
};

const applyCasualStyle = (text: string, intensity: number): string => {
  let humanized = text;
  
  // The higher the intensity, the more changes we make
  const changeIntensity = intensity / 100;
  
  // Add some filler words (higher intensity = more changes)
  if (Math.random() < changeIntensity) {
    humanized = humanized.replace(/\. /g, '. Actually, ');
    humanized = humanized.replace(/\? /g, '? Well, ');
  }
  
  // Replace some words with more casual synonyms
  humanized = humanized.replace(/important/g, 'crucial');
  humanized = humanized.replace(/good/g, 'great');
  humanized = humanized.replace(/bad/g, 'terrible');
  humanized = humanized.replace(/big/g, 'huge');
  
  // Add some "thinking" phrases
  if (humanized.length > 100 && Math.random() < changeIntensity) {
    const midPoint = Math.floor(humanized.length / 2);
    const insertPoint = humanized.indexOf('. ', midPoint) + 2;
    if (insertPoint > 2) {
      humanized = humanized.slice(0, insertPoint) + 
                  "I think this is really interesting. " + 
                  humanized.slice(insertPoint);
    }
  }
  
  // Add some contractions for a more casual tone
  humanized = humanized.replace(/it is/g, "it's");
  humanized = humanized.replace(/that is/g, "that's");
  humanized = humanized.replace(/they are/g, "they're");
  
  return humanized;
};

const applyProfessionalStyle = (text: string, intensity: number): string => {
  let humanized = text;
  
  // The higher the intensity, the more changes we make
  const changeIntensity = intensity / 100;
  
  // Make language more formal but conversational
  humanized = humanized.replace(/sort of/g, 'somewhat');
  humanized = humanized.replace(/a lot/g, 'significantly');
  humanized = humanized.replace(/amazing/g, 'impressive');
  humanized = humanized.replace(/big/g, 'substantial');
  
  // Add professional phrases
  if (humanized.length > 100 && Math.random() < changeIntensity) {
    const midPoint = Math.floor(humanized.length / 2);
    const insertPoint = humanized.indexOf('. ', midPoint) + 2;
    if (insertPoint > 2) {
      humanized = humanized.slice(0, insertPoint) + 
                  "From my professional experience, this approach has merit. " + 
                  humanized.slice(insertPoint);
    }
  }
  
  return humanized;
};

const applyAcademicStyle = (text: string, intensity: number): string => {
  let humanized = text;
  
  // The higher the intensity, the more changes we make
  const changeIntensity = intensity / 100;
  
  // Make language more formal and precise
  humanized = humanized.replace(/show/g, 'demonstrate');
  humanized = humanized.replace(/use/g, 'utilize');
  humanized = humanized.replace(/find out/g, 'investigate');
  humanized = humanized.replace(/look at/g, 'examine');
  
  // Add scholarly phrases
  if (humanized.length > 100 && Math.random() < changeIntensity) {
    const midPoint = Math.floor(humanized.length / 2);
    const insertPoint = humanized.indexOf('. ', midPoint) + 2;
    if (insertPoint > 2) {
      humanized = humanized.slice(0, insertPoint) + 
                  "This analysis contributes to the existing literature by addressing a notable gap. " + 
                  humanized.slice(insertPoint);
    }
  }
  
  return humanized;
};
