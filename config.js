// Configuration for LMA Smart Search Sidecar
// Centralized configuration for easy tuning

const CONFIG = {
  // Scoring weights for relevance calculation
  SCORE_TITLE_MATCH: 30,
  SCORE_KEYWORD_MATCH: 20,
  SCORE_SUMMARY_MATCH: 10,
  
  // Semantic gate threshold
  // If no keywords match, apply this penalty
  SEMANTIC_GATE_PENALTY: 0.4,
  
  // UI delays (milliseconds)
  SEARCH_DELAY: 800,
  
  // Results display
  MAX_RESULTS: 3,
  MIN_CONFIDENCE_THRESHOLD: 0
};
