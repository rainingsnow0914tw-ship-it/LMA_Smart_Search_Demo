// LMA Search Engine - Offline Intent Index Mode
// Implements pre-indexed semantic mapping with keyword-based fallback

class LMASearchEngine {
  constructor() {
    this.corpus = null;
    this.queryMap = null;
  }

  // Initialize: Load document corpus and query mappings
  async init() {
    try {
      const corpusResponse = await fetch('data/corpus.json');
      if (!corpusResponse.ok) {
        throw new Error(`Failed to load corpus: ${corpusResponse.status}`);
      }
      
      this.corpus = await corpusResponse.json();
      
      if (!this.corpus || this.corpus.length === 0) {
        throw new Error('Corpus is empty');
      }
      
      console.log(`✓ Loaded ${this.corpus.length} documents`);
      
      // Load query map (optional)
      try {
        const mapResponse = await fetch('data/query-map.json');
        if (mapResponse.ok) {
          this.queryMap = await mapResponse.json();
          console.log(`✓ Loaded ${Object.keys(this.queryMap).length} predefined queries`);
        }
      } catch (e) {
        console.log('Query map not available, using keyword search only');
        this.queryMap = null;
      }
      
    } catch (error) {
      console.error('Failed to initialize search engine:', error);
      throw error;
    }
  }

  // Main search function
  search(query) {
    // Step 1: Fuzzy match against query map (for demo stability)
    if (this.queryMap) {
      const normalized = query.toLowerCase().trim();
      
      const mappedKey = Object.keys(this.queryMap).find(k =>
        normalized.includes(k.toLowerCase()) ||
        k.toLowerCase().includes(normalized)
      );
      
      if (mappedKey) {
        console.log(`✓ Matched predefined query: "${mappedKey}"`);
        return this.getDocumentsByIds(this.queryMap[mappedKey]);
      }
    }

    // Step 2: Fallback to keyword-based search
    console.log('→ Using keyword-based search');
    return this.keywordBasedSearch(query);
  }

  // Keyword-based search with semantic gate
  keywordBasedSearch(query) {
    const queryLower = query.toLowerCase();
    const queryTerms = this.extractKeywords(queryLower);
    
    if (queryTerms.length === 0) {
      return [];
    }
    
    const scoredDocs = this.corpus.map(doc => {
      const score = this.calculateRelevance(queryTerms, doc);
      return { ...doc, score };
    });

    // Sort by score and filter
    return scoredDocs
      .sort((a, b) => b.score - a.score)
      .filter(doc => doc.score > CONFIG.MIN_CONFIDENCE_THRESHOLD)
      .slice(0, CONFIG.MAX_RESULTS)
      .map((doc, index) => ({
        ...doc,
        rank: index + 1,
        confidence: Math.round(doc.score)
      }));
  }

  // Extract meaningful keywords from query
  extractKeywords(text) {
    const stopwords = [
      'how', 'does', 'what', 'when', 'where', 'who', 'why',
      'the', 'a', 'an', 'and', 'or', 'but', 'for', 'to', 
      'in', 'on', 'at', 'by', 'with', 'from', 'should',
      'can', 'could', 'would', 'is', 'are', 'was', 'were',
      'be', 'been', 'being', 'have', 'has', 'had', 'do',
      'does', 'did', 'will', 'shall', 'may', 'might', 'must'
    ];
    
    return text
      .split(/\W+/)
      .filter(word => word.length > 2 && !stopwords.includes(word));
  }

  // Calculate relevance score with semantic gate
  calculateRelevance(queryTerms, doc) {
    let score = 0;
    const docKeywordsLower = doc.keywords.map(k => k.toLowerCase());
    
    queryTerms.forEach(term => {
      // Title match = highest score
      if (doc.title.toLowerCase().includes(term)) {
        score += CONFIG.SCORE_TITLE_MATCH;
      }
      // Keywords match = medium score
      else if (docKeywordsLower.some(k => k.includes(term))) {
        score += CONFIG.SCORE_KEYWORD_MATCH;
      }
      // Summary match = lowest score
      else if (doc.summary.toLowerCase().includes(term)) {
        score += CONFIG.SCORE_SUMMARY_MATCH;
      }
    });

    // Semantic Gate: penalty if no keyword matches
    const hasKeywordMatch = queryTerms.some(term => 
      docKeywordsLower.some(k => k.includes(term))
    );
    
    if (!hasKeywordMatch && score > 0) {
      score *= CONFIG.SEMANTIC_GATE_PENALTY;
      console.log(`⚠ Applied semantic gate penalty to "${doc.title}"`);
    }

    // Normalize to 0-100
    return Math.min(score, 100);
  }

  // Get documents by IDs (for predefined query mappings)
  getDocumentsByIds(mapping) {
    const { primary, confidence } = mapping;
    
    return primary.map((docId, index) => {
      const doc = this.corpus.find(d => d.id === docId);
      if (!doc) {
        console.error(`Document not found: ${docId}`);
        return null;
      }
      return {
        ...doc,
        rank: index + 1,
        confidence: confidence[index]
      };
    }).filter(doc => doc !== null);
  }

  // Generate explanation for why a document matched
  explainMatch(query, doc) {
    const queryTerms = this.extractKeywords(query.toLowerCase());
    const matches = [];
    const seenPairs = new Set(); // Track what we've already shown

    // Check title matches
    queryTerms.forEach(term => {
      if (doc.title.toLowerCase().includes(term)) {
        const pairKey = `${term}:title`;
        if (!seenPairs.has(pairKey)) {
          matches.push({
            query: term,
            document: `document title contains "${term}"`,
            type: 'title'
          });
          seenPairs.add(pairKey);
        }
      }
    });

    // Check keyword matches (only show if different from query term)
    queryTerms.forEach(term => {
      doc.keywords.forEach(keyword => {
        const keywordLower = keyword.toLowerCase();
        // Only show if keyword contains the term AND keyword is not exactly the same as term
        if (keywordLower.includes(term) && keywordLower !== term) {
          const pairKey = `${term}:${keyword}`;
          if (!seenPairs.has(pairKey)) {
            matches.push({
              query: term,
              document: `related keyword: "${keyword}"`,
              type: 'keyword'
            });
            seenPairs.add(pairKey);
          }
        }
      });
    });

    return matches;
  }
}
