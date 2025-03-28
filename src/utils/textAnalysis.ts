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
  const avgLength = sentenceLengths.reduce((sum, len) => sum + len, 0) / Math.max(1, sentenceLengths.length);
  const variance = sentenceLengths.reduce((sum, len) => sum + Math.pow(len - avgLength, 2), 0) / Math.max(1, sentenceLengths.length);
  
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
  const repetitionRatio = uniquePairs.size / Math.max(1, wordPairs.length); // Avoid division by zero
  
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
  const functionWordRatio = functionWordCount / Math.max(1, words.length); // Avoid division by zero
  
  // Average word length
  const totalCharacters = words.reduce((sum, word) => sum + word.length, 0);
  const avgWordLength = totalCharacters / Math.max(1, words.length); // Avoid division by zero
  
  // Lexical diversity
  const uniqueWords = new Set(words);
  const lexicalDiversity = uniqueWords.size / Math.max(1, words.length); // Avoid division by zero
  
  // Punctuation frequency
  const punctuationMarks = text.match(/[.,;:!?()[\]{}""''`"]/g) || [];
  const punctuationRatio = punctuationMarks.length / Math.max(1, text.length); // Avoid division by zero
  
  // Sentence complexity (average words per sentence)
  const avgWordsPerSentence = words.length / Math.max(1, sentences.length); // Avoid division by zero
  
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

// Enhanced humanization styles and strategies
export interface HumanizationOptions {
  style: 'casual' | 'professional' | 'academic' | 'creative';
  intensity: number; // 0-100
  preserveVoice: boolean;
  targetHighDetection: boolean;
  paragraphSelections?: number[]; // Indexes of paragraphs to humanize
}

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

// Get paragraphs from text with detection scores
export const getParagraphsWithScores = (text: string): { 
  paragraphs: string[], 
  scores: number[],
  highestDetectionParagraphs: number[]
} => {
  // Split text into paragraphs
  const paragraphs = text.split(/\n\s*\n/).filter(p => p.trim().length > 0);
  if (paragraphs.length === 0) return { paragraphs: [text], scores: [50], highestDetectionParagraphs: [0] };
  
  // Calculate AI detection score for each paragraph
  const scores = paragraphs.map(paragraph => {
    const { perplexity, burstiness } = calculatePerplexityAndBurstiness(paragraph);
    const stylometrics = extractStylometricFeatures(paragraph);
    
    // Simplified scoring algorithm for demo
    const perplexityScore = Math.min(100, Math.max(0, 100 - perplexity));
    const diversityScore = Math.min(100, Math.max(0, 100 - (stylometrics.lexicalDiversity * 100)));
    const structureScore = Math.min(100, Math.max(0, 100 - burstiness));
    
    // Combined score (higher means more AI-like)
    return (perplexityScore * 0.4) + (diversityScore * 0.3) + (structureScore * 0.3);
  });
  
  // Find paragraphs with highest detection scores
  const sortedIndexes = scores.map((score, index) => ({ score, index }))
                             .sort((a, b) => b.score - a.score)
                             .map(item => item.index);
  
  // Take top 30% of paragraphs or at least one
  const numToTake = Math.max(1, Math.ceil(paragraphs.length * 0.3));
  const highestDetectionParagraphs = sortedIndexes.slice(0, numToTake);
  
  return { paragraphs, scores, highestDetectionParagraphs };
};

// Enhanced humanization with multiple strategies and styles
export const humanizeText = async (
  text: string, 
  options: Partial<HumanizationOptions> = {}
) => {
  // Merge with default options
  const defaultOptions: HumanizationOptions = {
    style: 'casual',
    intensity: 50,
    preserveVoice: true,
    targetHighDetection: false,
    paragraphSelections: undefined
  };
  
  const fullOptions: HumanizationOptions = { ...defaultOptions, ...options };
  
  // Simulate API request delay
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  // If targeting high detection paragraphs or specific paragraphs
  if (fullOptions.targetHighDetection || fullOptions.paragraphSelections) {
    const { paragraphs, highestDetectionParagraphs } = getParagraphsWithScores(text);
    
    // Determine which paragraphs to humanize
    const paragraphsToHumanize = fullOptions.paragraphSelections || 
                                (fullOptions.targetHighDetection ? highestDetectionParagraphs : 
                                paragraphs.map((_, i) => i));
    
    // Apply humanization to selected paragraphs
    const humanizedParagraphs = paragraphs.map((paragraph, index) => {
      if (paragraphsToHumanize.includes(index)) {
        return applyHumanization(paragraph, fullOptions);
      }
      return paragraph;
    });
    
    return humanizedParagraphs.join('\n\n');
  }
  
  // Apply humanization to entire text
  return applyHumanization(text, fullOptions);
};

// Apply humanization techniques based on options
const applyHumanization = (text: string, options: HumanizationOptions): string => {
  let humanized = text;
  
  // Intensity determines how many transformations to apply
  const changeIntensity = options.intensity / 100;
  
  // Apply style-specific transformations
  if (options.style === 'casual') {
    humanized = applyCasualStyle(humanized, options.intensity, options.preserveVoice);
  } else if (options.style === 'professional') {
    humanized = applyProfessionalStyle(humanized, options.intensity, options.preserveVoice);
  } else if (options.style === 'academic') {
    humanized = applyAcademicStyle(humanized, options.intensity, options.preserveVoice);
  } else if (options.style === 'creative') {
    humanized = applyCreativeStyle(humanized, options.intensity, options.preserveVoice);
  }
  
  // Always apply sentence restructuring
  humanized = restructureSentences(humanized, changeIntensity);
  
  return humanized;
};

// Sentence restructuring for all styles
const restructureSentences = (text: string, intensity: number): string => {
  const sentences = text.match(/[^.!?]+[.!?]+/g) || [];
  if (sentences.length < 2) return text; // Skip if not enough sentences
  
  // Only restructure some sentences based on intensity
  const numToRestructure = Math.ceil(sentences.length * intensity * 0.3); // Max 30% of sentences
  
  // Select random sentences to restructure
  const indexesToRestructure = new Set<number>();
  while (indexesToRestructure.size < numToRestructure) {
    indexesToRestructure.add(Math.floor(Math.random() * sentences.length));
  }
  
  // Apply different restructuring techniques
  const restructuredSentences = sentences.map((sentence, index) => {
    if (!indexesToRestructure.has(index)) return sentence;
    
    // Choose a random restructuring technique
    const technique = Math.floor(Math.random() * 4);
    
    switch (technique) {
      case 0: // Invert sentence structure (move clause from end to beginning)
        if (sentence.includes(',')) {
          const parts = sentence.split(',');
          if (parts.length >= 2) {
            return `${parts[parts.length - 1].trim()} ${parts.slice(0, parts.length - 1).join(',')}`; 
          }
        }
        return sentence;
        
      case 1: // Break into two sentences
        if (sentence.length > 40 && (sentence.includes(' and ') || sentence.includes(' but '))) {
          let splitPoint = sentence.indexOf(' and ');
          if (splitPoint === -1) splitPoint = sentence.indexOf(' but ');
          
          if (splitPoint !== -1) {
            const firstPart = sentence.substring(0, splitPoint).trim();
            const secondPart = sentence.substring(splitPoint + 5).trim();
            
            // Ensure first part ends with punctuation and second part starts with capital
            const firstWithPunctuation = firstPart.endsWith('.') || firstPart.endsWith('!') || firstPart.endsWith('?') 
              ? firstPart : `${firstPart}.`;
              
            const secondWithCapital = secondPart.charAt(0).toUpperCase() + secondPart.slice(1);
            
            return `${firstWithPunctuation} ${secondWithCapital}`;
          }
        }
        return sentence;
        
      case 2: // Use active voice instead of passive voice
        if (sentence.includes(' by ') && sentence.includes(' was ')) {
          const byIndex = sentence.indexOf(' by ');
          const wasIndex = sentence.indexOf(' was ');
          
          if (wasIndex < byIndex) {
            const subject = sentence.substring(byIndex + 4).split(' ')[0]; 
            const object = sentence.substring(0, wasIndex).trim();
            const verb = sentence.substring(wasIndex + 5, byIndex).trim();
            
            // Basic attempt at converting to active voice
            return `${subject} ${verb} ${object}${sentence.substring(byIndex + subject.length + 4)}`;
          }
        }
        return sentence;
        
      case 3: // Add or remove transitional phrases
        if (Math.random() < 0.5) {
          // Add transitional phrase
          const transitions = ['Actually, ', 'In fact, ', 'Interestingly, ', 'Of course, ', 'Simply put, '];
          const randomTransition = transitions[Math.floor(Math.random() * transitions.length)];
          
          return randomTransition + sentence.charAt(0).toLowerCase() + sentence.slice(1);
        } else {
          // Remove transitional phrases if they exist
          const transitionsToRemove = ['however, ', 'therefore, ', 'consequently, ', 'furthermore, ', 'moreover, '];
          
          for (const transition of transitionsToRemove) {
            if (sentence.toLowerCase().includes(transition)) {
              const lowerSentence = sentence.toLowerCase();
              const transitionIndex = lowerSentence.indexOf(transition);
              
              // Remove transition and capitalize the next word
              const withoutTransition = 
                sentence.substring(0, transitionIndex) + 
                sentence.charAt(transitionIndex + transition.length).toUpperCase() + 
                sentence.substring(transitionIndex + transition.length + 1);
                
              return withoutTransition;
            }
          }
        }
        return sentence;
        
      default:
        return sentence;
    }
  });
  
  return restructuredSentences.join(' ');
};

// Enhanced casual style with more transformations
const applyCasualStyle = (text: string, intensity: number, preserveVoice: boolean): string => {
  let humanized = text;
  
  // The higher the intensity, the more changes we make
  const changeIntensity = intensity / 100;
  
  // Word substitutions (common in all styles)
  if (changeIntensity > 0.3) {
    // Casual word substitutions
    const casualSubstitutions: Record<string, string[]> = {
      'important': ['crucial', 'key', 'essential', 'vital'],
      'good': ['great', 'awesome', 'fantastic', 'cool'],
      'bad': ['terrible', 'awful', 'horrible', 'not great'],
      'big': ['huge', 'massive', 'enormous', 'gigantic'],
      'small': ['tiny', 'little', 'miniature', 'compact'],
      'interesting': ['fascinating', 'cool', 'captivating', 'intriguing'],
      'difficult': ['tough', 'hard', 'challenging', 'tricky'],
      'easy': ['simple', 'straightforward', 'no-brainer', 'piece of cake'],
      'beautiful': ['gorgeous', 'stunning', 'amazing', 'lovely'],
      'happy': ['thrilled', 'stoked', 'psyched', 'excited']
    };
    
    // Apply substitutions with randomness
    for (const [original, replacements] of Object.entries(casualSubstitutions)) {
      // Only substitute some instances based on intensity
      const regex = new RegExp(`\\b${original}\\b`, 'gi');
      humanized = humanized.replace(regex, match => {
        // Higher intensity means more likely to substitute
        if (Math.random() < changeIntensity) {
          const replacement = replacements[Math.floor(Math.random() * replacements.length)];
          // Preserve case
          if (match === match.toUpperCase()) return replacement.toUpperCase();
          if (match[0] === match[0].toUpperCase()) return replacement.charAt(0).toUpperCase() + replacement.slice(1);
          return replacement;
        }
        return match;
      });
    }
  }
  
  // Add conversational elements
  if (Math.random() < changeIntensity) {
    // Add filler words and phrases
    const fillers = [
      { pattern: /\. /g, replacements: ['. Actually, ', '. Honestly, ', '. Basically, ', '. I think ', '. Look, '] },
      { pattern: /\? /g, replacements: ['? Well, ', '? Hmm, ', '? You know what, ', '? I mean, '] },
      { pattern: /! /g, replacements: ['! Wow, ', '! Geez, ', '! Man, ', '! Holy cow, '] }
    ];
    
    // Apply only some fillers based on intensity
    const numFillersToApply = Math.floor(changeIntensity * 3); // 0-3 filler types
    
    for (let i = 0; i < numFillersToApply; i++) {
      const filler = fillers[i % fillers.length];
      
      // Replace only some instances
      let match;
      let count = 0;
      let lastIndex = 0;
      let result = '';
      
      // Create a new instance of RegExp for each iteration
      const pattern = new RegExp(filler.pattern.source, filler.pattern.flags);
      
      while ((match = pattern.exec(humanized)) !== null) {
        // Only replace some instances based on random and intensity
        if (Math.random() < changeIntensity * 0.7) {
          const replacement = filler.replacements[Math.floor(Math.random() * filler.replacements.length)];
          result += humanized.substring(lastIndex, match.index) + match[0].replace(' ', replacement);
        } else {
          result += humanized.substring(lastIndex, match.index + match[0].length);
        }
        
        lastIndex = match.index + match[0].length;
        count++;
        
        // Limit number of replacements based on intensity
        if (count >= changeIntensity * 3) break;
      }
      
      result += humanized.substring(lastIndex);
      humanized = result;
    }
  }
  
  // Add personal anecdotes or opinions for high intensity
  if (intensity > 70 && humanized.length > 100 && Math.random() < changeIntensity) {
    const midPoint = Math.floor(humanized.length / 2);
    const insertPoint = humanized.indexOf('. ', midPoint) + 2;
    
    if (insertPoint > 2) {
      const anecdotes = [
        "I've been there before and it's definitely not easy. ",
        "From my experience, this is super important. ",
        "I think this is really interesting. ",
        "Not gonna lie, I was skeptical about this at first. ",
        "This reminds me of something I saw last week. "
      ];
      
      const anecdote = anecdotes[Math.floor(Math.random() * anecdotes.length)];
      humanized = humanized.slice(0, insertPoint) + anecdote + humanized.slice(insertPoint);
    }
  }
  
  // Add contractions for a more casual tone
  if (changeIntensity > 0.2) {
    const contractions = [
      { pattern: /it is\b/g, replacement: "it's" },
      { pattern: /that is\b/g, replacement: "that's" },
      { pattern: /they are\b/g, replacement: "they're" },
      { pattern: /i am\b/g, replacement: "I'm" },
      { pattern: /you are\b/g, replacement: "you're" },
      { pattern: /we are\b/g, replacement: "we're" },
      { pattern: /he is\b/g, replacement: "he's" },
      { pattern: /she is\b/g, replacement: "she's" },
      { pattern: /would not\b/g, replacement: "wouldn't" },
      { pattern: /could not\b/g, replacement: "couldn't" },
      { pattern: /should not\b/g, replacement: "shouldn't" },
      { pattern: /will not\b/g, replacement: "won't" },
      { pattern: /can not\b/g, replacement: "can't" },
      { pattern: /do not\b/g, replacement: "don't" }
    ];
    
    // Apply contractions
    for (const { pattern, replacement } of contractions) {
      humanized = humanized.replace(pattern, replacement);
    }
  }
  
  return humanized;
};

// Professional style focuses on clarity, polish, and business terminology
const applyProfessionalStyle = (text: string, intensity: number, preserveVoice: boolean): string => {
  let humanized = text;
  
  // The higher the intensity, the more changes we make
  const changeIntensity = intensity / 100;
  
  // Word substitutions
  if (changeIntensity > 0.3) {
    // Professional word substitutions
    const professionalSubstitutions: Record<string, string[]> = {
      'use': ['utilize', 'leverage', 'employ', 'implement'],
      'get': ['acquire', 'obtain', 'secure', 'procure'],
      'make': ['develop', 'produce', 'create', 'formulate'],
      'think': ['consider', 'evaluate', 'assess', 'analyze'],
      'good': ['effective', 'beneficial', 'advantageous', 'favorable'],
      'bad': ['suboptimal', 'unfavorable', 'ineffective', 'problematic'],
      'big': ['substantial', 'significant', 'considerable', 'extensive'],
      'small': ['minimal', 'modest', 'limited', 'minor'],
      'problem': ['challenge', 'issue', 'obstacle', 'impediment'],
      'idea': ['concept', 'approach', 'proposition', 'strategy']
    };
    
    // Apply substitutions with randomness
    for (const [original, replacements] of Object.entries(professionalSubstitutions)) {
      const regex = new RegExp(`\\b${original}\\b`, 'gi');
      humanized = humanized.replace(regex, match => {
        if (Math.random() < changeIntensity) {
          const replacement = replacements[Math.floor(Math.random() * replacements.length)];
          // Preserve case
          if (match === match.toUpperCase()) return replacement.toUpperCase();
          if (match[0] === match[0].toUpperCase()) return replacement.charAt(0).toUpperCase() + replacement.slice(1);
          return replacement;
        }
        return match;
      });
    }
  }
  
  // Add professional phrases
  if (Math.random() < changeIntensity && humanized.length > 100) {
    const midPoint = Math.floor(humanized.length / 2);
    const insertPoint = humanized.indexOf('. ', midPoint) + 2;
    
    if (insertPoint > 2) {
      const phrases = [
        "From a professional standpoint, this approach has merit. ",
        "Based on industry best practices, we should consider this carefully. ",
        "This aligns with current market trends. ",
        "Taking a strategic perspective, we can identify several key factors. ",
        "When examining the data objectively, the conclusion becomes clear. "
      ];
      
      const phrase = phrases[Math.floor(Math.random() * phrases.length)];
      humanized = humanized.slice(0, insertPoint) + phrase + humanized.slice(insertPoint);
    }
  }
  
  // Add transition phrases for structure and flow
  if (changeIntensity > 0.4) {
    const sentences = humanized.match(/[^.!?]+[.!?]+/g) || [];
    if (sentences.length > 3) {
      // Select a few sentences to add transitions
      const numToAdd = Math.min(3, Math.floor(sentences.length * changeIntensity * 0.3));
      const positions = new Set<number>();
      
      // Choose positions, avoiding first and last sentence
      while (positions.size < numToAdd) {
        const pos = Math.floor(Math.random() * (sentences.length - 2)) + 1;
        positions.add(pos);
      }
      
      const transitions = [
        "Furthermore, ", "Additionally, ", "Moreover, ", "In addition, ",
        "Subsequently, ", "Consequently, ", "Accordingly, ", "Therefore, ",
        "As a result, ", "On that basis, ", "With this in mind, "
      ];
      
      // Add transitions
      sentences.forEach((sentence, index) => {
        if (positions.has(index)) {
          const transition = transitions[Math.floor(Math.random() * transitions.length)];
          sentences[index] = transition + sentence.charAt(0).toLowerCase() + sentence.slice(1);
        }
      });
      
      humanized = sentences.join(' ');
    }
  }
  
  return humanized;
};

// Academic style focuses on formal language, complex structure, and scholarly tone
const applyAcademicStyle = (text: string, intensity: number, preserveVoice: boolean): string => {
  let humanized = text;
  
  // The higher the intensity, the more changes we make
  const changeIntensity = intensity / 100;
  
  // Word substitutions
  if (changeIntensity > 0.3) {
    // Academic word substitutions
    const academicSubstitutions: Record<string, string[]> = {
      'show': ['demonstrate', 'elucidate', 'illustrate', 'explicate'],
      'use': ['utilize', 'employ', 'harness', 'implement'],
      'find': ['discover', 'ascertain', 'determine', 'discern'],
      'look at': ['examine', 'investigate', 'scrutinize', 'analyze'],
      'think about': ['contemplate', 'consider', 'reflect upon', 'ruminate on'],
      'start': ['initiate', 'commence', 'inaugurate', 'instigate'],
      'end': ['conclude', 'terminate', 'finalize', 'culminate'],
      'get': ['obtain', 'acquire', 'procure', 'attain'],
      'change': ['transform', 'transmute', 'metamorphose', 'convert'],
      'make': ['construct', 'fabricate', 'synthesize', 'generate']
    };
    
    // Apply substitutions with randomness
    for (const [original, replacements] of Object.entries(academicSubstitutions)) {
      const regex = new RegExp(`\\b${original}\\b`, 'gi');
      humanized = humanized.replace(regex, match => {
        if (Math.random() < changeIntensity) {
          const replacement = replacements[Math.floor(Math.random() * replacements.length)];
          // Preserve case
          if (match === match.toUpperCase()) return replacement.toUpperCase();
          if (match[0] === match[0].toUpperCase()) return replacement.charAt(0).toUpperCase() + replacement.slice(1);
          return replacement;
        }
        return match;
      });
    }
  }
  
  // Add scholarly phrases
  if (Math.random() < changeIntensity && humanized.length > 100) {
    const midPoint = Math.floor(humanized.length / 2);
    const insertPoint = humanized.indexOf('. ', midPoint) + 2;
    
    if (insertPoint > 2) {
      const phrases = [
        "This analysis contributes to the existing literature by addressing a notable gap. ",
        "The theoretical implications of this concept are multifaceted. ",
        "Prior research has established a foundation upon which this work builds. ",
        "Critical examination reveals several salient points worth consideration. ",
        "Upon thorough investigation, certain patterns become discernible. "
      ];
      
      const phrase = phrases[Math.floor(Math.random() * phrases.length)];
      humanized = humanized.slice(0, insertPoint) + phrase + humanized.slice(insertPoint);
    }
  }
  
  // Add complex sentence structures
  if (changeIntensity > 0.5) {
    const sentences = humanized.match(/[^.!?]+[.!?]+/g) || [];
    if (sentences.length > 2) {
      // Select a few simple sentences to make more complex
      const numToModify = Math.min(2, Math.floor(sentences.length * changeIntensity * 0.25));
      const positionsToModify = new Set<number>();
      
      // Find simple sentences (fewer words, no commas)
      const simpleSentences = sentences
        .map((sentence, index) => ({ sentence, index }))
        .filter(item => !item.sentence.includes(',') && item.sentence.split(' ').length < 15)
        .map(item => item.index);
      
      // Choose positions from simple sentences
      for (let i = 0; i < Math.min(numToModify, simpleSentences.length); i++) {
        positionsToModify.add(simpleSentences[i]);
      }
      
      // Add complexity to chosen sentences
      sentences.forEach((sentence, index) => {
        if (positionsToModify.has(index)) {
          // Add subordinate clauses or qualifying phrases
          const complexifiers = [
            `Despite the apparent simplicity of this matter, ${sentence.charAt(0).toLowerCase() + sentence.slice(1)}`,
            `While acknowledging the limitations inherent in such approaches, ${sentence.charAt(0).toLowerCase() + sentence.slice(1)}`,
            `In accordance with established methodological paradigms, ${sentence.charAt(0).toLowerCase() + sentence.slice(1)}`,
            `As previously articulated in the relevant literature, ${sentence.charAt(0).toLowerCase() + sentence.slice(1)}`,
            `When considered within the broader theoretical framework, ${sentence.charAt(0).toLowerCase() + sentence.slice(1)}`
          ];
          
          sentences[index] = complexifiers[Math.floor(Math.random() * complexifiers.length)];
        }
      });
      
      humanized = sentences.join(' ');
    }
  }
  
  // Replace simple connecting words with more formal ones
  if (changeIntensity > 0.3) {
    const formalReplacements = [
      { pattern: /\bbut\b/g, replacements: ['however', 'nevertheless', 'nonetheless', 'conversely'] },
      { pattern: /\bso\b/g, replacements: ['therefore', 'thus', 'consequently', 'accordingly'] },
      { pattern: /\band\b/g, replacements: ['moreover', 'furthermore', 'additionally', 'in addition'] },
      { pattern: /\balso\b/g, replacements: ['similarly', 'likewise', 'correspondingly', 'analogously'] },
      { pattern: /\bbecause\b/g, replacements: ['due to the fact that', 'as a result of', 'owing to', 'in light of'] }
    ];
    
    // Apply replacements with probability based on intensity
    for (const { pattern, replacements } of formalReplacements) {
      humanized = humanized.replace(pattern, match => {
        if (Math.random() < changeIntensity * 0.7) {
          const replacement = replacements[Math.floor(Math.random() * replacements.length)];
          // Preserve sentence position formatting
          if (match === match.charAt(0).toUpperCase() + match.slice(1)) {
            return replacement.charAt(0).toUpperCase() + replacement.slice(1);
          }
          return replacement;
        }
        return match;
      });
    }
  }
  
  return humanized;
};

// Creative style focuses on vivid language, varied structures, and unique voice
const applyCreativeStyle = (text: string, intensity: number, preserveVoice: boolean): string => {
  let humanized = text;
  
  // The higher the intensity, the more changes we make
  const changeIntensity = intensity / 100;
  
  // Word substitutions with more expressive alternatives
  if (changeIntensity > 0.3) {
    // Creative word substitutions
    const creativeSubstitutions: Record<string, string[]> = {
      'walk': ['stroll', 'saunter', 'amble', 'meander', 'stride'],
      'look': ['gaze', 'glimpse', 'peer', 'stare', 'glance'],
      'said': ['exclaimed', 'murmured', 'uttered', 'declared', 'proclaimed'],
      'happy': ['delighted', 'jubilant', 'ecstatic', 'overjoyed', 'blissful'],
      'sad': ['melancholy', 'despondent', 'heartbroken', 'gloomy', 'downcast'],
      'big': ['immense', 'colossal', 'towering', 'monumental', 'vast'],
      'small': ['diminutive', 'minuscule', 'tiny', 'petite', 'microscopic'],
      'good': ['marvelous', 'splendid', 'magnificent', 'delightful', 'sublime'],
      'bad': ['dreadful', 'abysmal', 'atrocious', 'appalling', 'woeful'],
      'interesting': ['captivating', 'mesmerizing', 'enthralling', 'spellbinding', 'riveting']
    };
    
    // Apply substitutions with randomness
    for (const [original, replacements] of Object.entries(creativeSubstitutions)) {
      const regex = new RegExp(`\\b${original}\\b`, 'gi');
      humanized = humanized.replace(regex, match => {
        if (Math.random() < changeIntensity) {
          const replacement = replacements[Math.floor(Math.random() * replacements.length)];
          // Preserve case
          if (match === match.toUpperCase()) return replacement.toUpperCase();
          if (match[0] === match[0].toUpperCase()) return replacement.charAt(0).toUpperCase() + replacement.slice(1);
          return replacement;
        }
        return match;
      });
    }
  }
  
  // Add creative descriptions and metaphors
  if (Math.random() < changeIntensity * 0.7 && humanized.length > 100) {
    const sentences = humanized.match(/[^.!?]+[.!?]+/g) || [];
    if (sentences.length > 2) {
      // Choose a sentence to enhance
      const enhanceIndex = Math.floor(Math.random() * sentences.length);
      
      // Creative enhancements
      const enhancements = [
        (s: string) => s.replace(/\b(the|a|an)\s+(\w+)\b/i, (match, article, noun) => 
          `${article} ${['vibrant', 'enigmatic', 'luminous', 'weathered', 'majestic'][Math.floor(Math.random() * 5)]} ${noun}`),
        (s: string) => `${s.trim()} Like a whisper in a hurricane, it demanded attention.`,
        (s: string) => `${s.trim()} The thought lingered like morning dew on a spider's web.`,
        (s: string) => `In a world where certainty is a luxury, ${s.charAt(0).toLowerCase() + s.slice(1)}`,
        (s: string) => `${s.trim()} This wasn't just figurative; it was the skeleton key to understanding everything.`
      ];
      
      // Apply a random enhancement
      sentences[enhanceIndex] = enhancements[Math.floor(Math.random() * enhancements.length)](sentences[enhanceIndex]);
      
      humanized = sentences.join(' ');
    }
  }
  
  // Vary sentence structures more dramatically
  if (changeIntensity > 0.5) {
    const sentences = humanized.match(/[^.!?]+[.!?]+/g) || [];
    if (sentences.length > 3) {
      // Select a few sentences to restructure
      const numToModify = Math.min(3, Math.floor(sentences.length * changeIntensity * 0.3));
      const positionsToModify = new Set<number>();
      
      // Choose positions
      while (positionsToModify.size < numToModify) {
        positionsToModify.add(Math.floor(Math.random() * sentences.length));
      }
      
      // Apply creative restructuring to chosen sentences
      sentences.forEach((sentence, index) => {
        if (positionsToModify.has(index)) {
          // Different restructuring techniques
          const techniques = [
            // Question transformation
            (s: string) => {
              const words = s.split(' ');
              if (words.length > 5) {
                return `${words.slice(0, Math.floor(words.length / 2)).join(' ')}? ${words.slice(Math.floor(words.length / 2)).join(' ')}`;
              }
              return s;
            },
            // Dramatic pause with em dash
            (s: string) => {
              const midPoint = Math.floor(s.length / 2);
              const insertPoint = s.indexOf(' ', midPoint);
              if (insertPoint > 0) {
                return `${s.slice(0, insertPoint)} — ${s.slice(insertPoint + 1)}`;
              }
              return s;
            },
            // Fragment creation
            (s: string) => {
              if (s.length > 30) {
                return s.replace(/\. /, '. Absolutely. ');
              }
              return s;
            },
            // Rhetorical question
            (s: string) => {
              if (!s.includes('?')) {
                return `${s.trim()} Isn't that something to consider?`;
              }
              return s;
            }
          ];
          
          sentences[index] = techniques[Math.floor(Math.random() * techniques.length)](sentences[index]);
        }
      });
      
      humanized = sentences.join(' ');
    }
  }
  
  // Add sensory details
  if (changeIntensity > 0.6) {
    const sensoryAdditions = [
      { pattern: /\bsaw\b/g, replacements: ['glimpsed', 'noticed', 'spotted', 'observed', 'caught sight of'] },
      { pattern: /\bheard\b/g, replacements: ['detected', 'distinguished', 'discerned', 'perceived', 'caught'] },
      { pattern: /\bfelt\b/g, replacements: ['experienced', 'sensed', 'perceived', 'was aware of', 'registered'] },
      { pattern: /\bsmelled\b/g, replacements: ['detected the aroma of', 'caught the scent of', 'inhaled the fragrance of', 'sensed the odor of'] }
    ];
    
    // Apply sensory enhancements
    for (const { pattern, replacements } of sensoryAdditions) {
      humanized = humanized.replace(pattern, match => {
        if (Math.random() < changeIntensity * 0.8) {
          const replacement = replacements[Math.floor(Math.random() * replacements.length)];
          // Preserve case
          if (match === match.toUpperCase()) return replacement.toUpperCase();
          if (match[0] === match[0].toUpperCase()) return replacement.charAt(0).toUpperCase() + replacement.slice(1);
          return replacement;
        }
        return match;
      });
    }
  }
  
  return humanized;
};

// Keep existing utility function for backwards compatibility
const createHumanizedVersion = (text: string): string => {
  // Default humanization (casual style)
  return applyCasualStyle(text, 50, true);
};
