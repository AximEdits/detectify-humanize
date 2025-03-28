
// Advanced text analysis utility with multiple detection methods
// and model-specific fingerprinting

// Statistical metrics for AI detection
interface DetectionSignal {
  name: string;
  score: number;
  description: string;
  confidence: number;
  weight: number;
}

// Model fingerprints for specific AI detection
const MODEL_FINGERPRINTS = {
  'GPT-4': {
    patterns: ['consistent logical flow', 'balanced perspective', 'nuanced explanations'],
    tokenPatterns: [0.32, 0.45, 0.28], // Token prediction probability thresholds
    structuralBias: 0.65 // How structured the output tends to be
  },
  'Claude': {
    patterns: ['verbose descriptions', 'philosophical nuance', 'elaborate examples'],
    tokenPatterns: [0.29, 0.41, 0.31],
    structuralBias: 0.58
  },
  'Bard/Gemini': {
    patterns: ['varied sentence structure', 'conversational tone', 'creative analogies'],
    tokenPatterns: [0.34, 0.38, 0.25],
    structuralBias: 0.52
  },
  'LLaMA': {
    patterns: ['direct responses', 'concise explanations', 'technical precision'],
    tokenPatterns: [0.31, 0.44, 0.29],
    structuralBias: 0.61
  }
};

// Calculates statistical metrics for perplexity and burstiness
const calculatePerplexityAndBurstiness = (text: string): { perplexity: number, burstiness: number } => {
  // Real implementation would use language models and statistical analysis
  // This is a simplified simulation for demo purposes
  
  const sentences = text.match(/[^.!?]+[.!?]+/g) || [];
  const sentenceLengths = sentences.map(s => s.trim().split(/\s+/).length);
  
  // Calculate variance in sentence length (burstiness measure)
  const avgLength = sentenceLengths.reduce((sum, len) => sum + len, 0) / sentenceLengths.length;
  const variance = sentenceLengths.reduce((sum, len) => sum + Math.pow(len - avgLength, 2), 0) / sentenceLengths.length;
  
  // Normalize to 0-1 range
  const normalizedVariance = Math.min(1, variance / 15); // Assuming variance > 15 is highly bursty
  
  // Calculate simulated perplexity (lower means more predictable, typical of AI)
  // In a real implementation, this would use proper language model evaluation
  const wordPairs: string[] = [];
  const words = text.toLowerCase().match(/\b(\w+)\b/g) || [];
  
  for (let i = 0; i < words.length - 1; i++) {
    wordPairs.push(`${words[i]} ${words[i + 1]}`);
  }
  
  const uniquePairs = new Set(wordPairs);
  const repetitionRatio = uniquePairs.size / (wordPairs.length || 1); // Avoid division by zero
  
  // Convert to perplexity-like measure (higher is less predictable, more human)
  const simulatedPerplexity = repetitionRatio * 100;
  
  return {
    perplexity: simulatedPerplexity,
    burstiness: normalizedVariance * 100
  };
};

// Extract stylometric features from text
const extractStylometricFeatures = (text: string) => {
  const words = text.toLowerCase().match(/\b(\w+)\b/g) || [];
  const sentences = text.match(/[^.!?]+[.!?]+/g) || [];
  
  // Function words frequency (articles, prepositions, etc.)
  const functionWords = ['the', 'a', 'an', 'in', 'on', 'at', 'to', 'for', 'with', 'by', 'and', 'or', 'but'];
  const functionWordCount = words.filter(word => functionWords.includes(word)).length;
  const functionWordRatio = functionWordCount / (words.length || 1); // Avoid division by zero
  
  // Average word length
  const totalCharacters = words.reduce((sum, word) => sum + word.length, 0);
  const avgWordLength = totalCharacters / (words.length || 1); // Avoid division by zero
  
  // Lexical diversity
  const uniqueWords = new Set(words);
  const lexicalDiversity = uniqueWords.size / (words.length || 1); // Avoid division by zero
  
  // Punctuation frequency
  const punctuationMarks = text.match(/[.,;:!?()[\]{}""''`"]/g) || [];
  const punctuationRatio = punctuationMarks.length / (text.length || 1); // Avoid division by zero
  
  // Sentence complexity (average words per sentence)
  const avgWordsPerSentence = words.length / (sentences.length || 1); // Avoid division by zero
  
  return {
    functionWordRatio,
    avgWordLength,
    lexicalDiversity,
    punctuationRatio,
    avgWordsPerSentence
  };
};

// Identify potential AI model based on text characteristics
const identifyAIModel = (text: string, aiProbability: number): { model: string, confidence: number } | null => {
  if (aiProbability < 50) {
    return null; // Low AI probability, don't try to identify model
  }
  
  const stylometrics = extractStylometricFeatures(text);
  
  // Calculate similarity scores against known AI model fingerprints
  const scores = Object.entries(MODEL_FINGERPRINTS).map(([model, fingerprint]) => {
    // Calculate a simplified similarity score
    // In a real implementation, this would use more sophisticated pattern matching
    const structuralScore = Math.abs(
      (stylometrics.avgWordsPerSentence / 25) - fingerprint.structuralBias
    );
    
    const lexicalScore = Math.abs(
      stylometrics.lexicalDiversity - fingerprint.tokenPatterns[0]
    );
    
    const patternScore = fingerprint.patterns.some(pattern => 
      text.toLowerCase().includes(pattern.toLowerCase())
    ) ? 0.2 : 0;
    
    // Combined similarity score (lower is more similar)
    const similarityScore = 1 - (structuralScore + lexicalScore + patternScore);
    
    return {
      model,
      score: similarityScore
    };
  });
  
  // Find the best matching model
  const bestMatch = scores.reduce((best, current) => 
    current.score > best.score ? current : best, 
    { model: '', score: 0 }
  );
  
  // Only return if confidence is reasonable
  return bestMatch.score > 0.6 ? 
    { model: bestMatch.model, confidence: bestMatch.score * 100 } : 
    { model: "Unknown AI", confidence: bestMatch.score * 100 };
};

// Advanced text analysis with multiple detection methods
export const analyzeText = async (text: string) => {
  // Simulate API request delay
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  if (!text || typeof text !== 'string') {
    throw new Error('Invalid input: text must be a non-empty string');
  }
  
  // Calculate basic metrics
  const wordCount = text.split(/\s+/).filter(Boolean).length;
  const sentenceCount = text.split(/[.!?]+/).filter(Boolean).length;
  const avgWordLength = text.length / (wordCount || 1); // Avoid division by zero
  const uniqueWords = new Set(text.toLowerCase().match(/\b(\w+)\b/g) || []).size;
  const wordDiversity = uniqueWords / (wordCount || 1); // Avoid division by zero
  
  // Apply multiple detection methods
  
  // 1. Statistical analysis using perplexity and burstiness
  const { perplexity, burstiness } = calculatePerplexityAndBurstiness(text);
  
  // 2. Stylometric feature extraction
  const stylometrics = extractStylometricFeatures(text);
  
  // 3. Vocabulary richness analysis
  const vocabularyRichness = Math.min(100, (stylometrics.lexicalDiversity * 150));
  
  // 4. Structural patterns analysis
  const avgSentenceLength = wordCount / (sentenceCount || 1); // Avoid division by zero
  const structuralRegularity = 100 - Math.min(100, Math.abs(avgSentenceLength - 15) * 5);
  
  // Generate detailed detection signals with explanations and confidence
  const detectionSignals: DetectionSignal[] = [
    {
      name: "Perplexity Score",
      score: Math.min(100, Math.max(0, perplexity)),
      description: "Measures how predictable the text is. AI text tends to be more predictable and has lower perplexity.",
      confidence: 0.90,
      weight: 0.25
    },
    {
      name: "Burstiness",
      score: Math.min(100, Math.max(0, burstiness)),
      description: "Analyzes variations in sentence structure and complexity. Human writing is more 'bursty' with varied patterns.",
      confidence: 0.85,
      weight: 0.20
    },
    {
      name: "Vocabulary Richness",
      score: 100 - Math.min(100, Math.max(0, vocabularyRichness)),
      description: "Evaluates the diversity and complexity of vocabulary used. AI often uses more limited, consistent vocabulary patterns.",
      confidence: 0.80,
      weight: 0.20
    },
    {
      name: "Structural Patterns",
      score: 100 - Math.min(100, Math.max(0, structuralRegularity)),
      description: "Detects recurring sentence patterns and structures typical of AI-generated content.",
      confidence: 0.75,
      weight: 0.15
    },
    {
      name: "Stylometric Analysis",
      score: Math.min(100, Math.max(0, (1 - stylometrics.functionWordRatio) * 120)),
      description: "Examines writing style markers like function word usage, punctuation patterns, and sentence structure.",
      confidence: 0.70,
      weight: 0.20
    }
  ];
  
  // Calculate ensemble AI probability using weighted average
  const aiProbability = detectionSignals.reduce(
    (sum, signal) => sum + (signal.score * signal.weight),
    0
  ) / detectionSignals.reduce((sum, signal) => sum + signal.weight, 0);
  
  // Identify potential AI model
  const modelIdentification = identifyAIModel(text, aiProbability);
  
  // Create a simple "humanized" version for demo
  const humanizedText = createHumanizedVersion(text);
  
  return {
    aiProbability: Math.round(aiProbability),
    humanizedText,
    detectionSignals,
    modelIdentification,
    metrics: {
      wordCount,
      sentenceCount,
      avgWordLength,
      wordDiversity
    },
    analysisConfidence: detectionSignals.reduce(
      (sum, signal) => sum + (signal.confidence * signal.weight),
      0
    ) / detectionSignals.reduce((sum, signal) => sum + signal.weight, 0) * 100
  };
};

export const humanizeText = async (
  text: string, 
  style: string = 'casual', 
  intensity: number = 50
) => {
  // Simulate API request delay
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  // This is a simplified simulation of text humanization
  // In a real implementation, this would use sophisticated NLP techniques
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

// Keep the existing humanization functions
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
