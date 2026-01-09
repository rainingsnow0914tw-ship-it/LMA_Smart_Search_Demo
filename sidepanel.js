// UI Controller for LMA Smart Search Sidecar

let searchEngine;

// Initialize on page load
document.addEventListener('DOMContentLoaded', async () => {
  try {
    searchEngine = new LMASearchEngine();
    await searchEngine.init();
    
    console.log('✓ Search engine initialized');
    
    // Bind event listeners
    document.getElementById('searchBtn').addEventListener('click', handleSearch);
    document.getElementById('queryInput').addEventListener('keypress', (e) => {
      if (e.key === 'Enter') handleSearch();
    });

    // Example query buttons
    document.querySelectorAll('.example-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.getElementById('queryInput').value = btn.textContent;
        handleSearch();
      });
    });
    
  } catch (error) {
    // Display friendly error message
    document.body.innerHTML = `
      <div class="error-container">
        <h2>⚠️ Unable to load document index</h2>
        <p class="error-message">
          The extension could not initialize properly.
          Please reload the extension or contact support.
        </p>
        <button class="reload-btn" onclick="location.reload()">
          Reload Extension
        </button>
      </div>
    `;
    console.error('Initialization failed:', error);
  }
});

// Handle search action
async function handleSearch() {
  const query = document.getElementById('queryInput').value.trim();
  
  if (!query) {
    alert('Please enter a search query');
    return;
  }

  console.log(`Searching for: "${query}"`);

  // Show loading state
  showLoading();

  // Simulate API delay for realistic demo
  await sleep(CONFIG.SEARCH_DELAY);

  // Execute search
  const results = searchEngine.search(query);

  // Display results
  if (results.length > 0) {
    displayResults(results, query);
  } else {
    showEmptyState();
  }
}

// Display search results
function displayResults(results, query) {
  hideAllStates();
  
  const container = document.getElementById('resultsContainer');
  const list = document.getElementById('resultsList');
  const count = document.getElementById('resultCount');
  
  count.textContent = `${results.length} ${results.length === 1 ? 'document' : 'documents'} found`;
  
  list.innerHTML = results.map(doc => `
    <div class="result-card" data-doc-id="${doc.id}">
      <div class="result-header">
        <span class="rank-badge">${getRankEmoji(doc.rank)}</span>
        <span class="confidence-badge">${doc.confidence}% match</span>
      </div>
      <h3 class="result-title">${escapeHtml(doc.title)}</h3>
      <p class="result-date">${escapeHtml(doc.date)}</p>
      <p class="result-category">${escapeHtml(doc.category)}</p>
      <p class="result-summary">${escapeHtml(doc.summary)}</p>
      <div class="result-actions">
        <button class="btn-explain" data-doc-id="${doc.id}">
          🧠 Why this matters for your deal
        </button>
        <a href="${doc.url}" target="_blank" rel="noopener noreferrer" class="btn-source">
          🔍 Open on LMA Website
        </a>
      </div>
      <div class="match-explanation hidden" id="explain-${doc.id}"></div>
    </div>
  `).join('');
  
  container.classList.remove('hidden');
  
  // Bind "Why this match?" buttons
  document.querySelectorAll('.btn-explain').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const docId = e.target.dataset.docId;
      toggleExplanation(docId, query);
    });
  });
}

// Toggle match explanation
function toggleExplanation(docId, query) {
  const explainDiv = document.getElementById(`explain-${docId}`);
  
  if (explainDiv.classList.contains('hidden')) {
    const doc = searchEngine.corpus.find(d => d.id === docId);
    
    // Try to get reasons from query map first (for predefined queries)
    let reasons = null;
    if (searchEngine.queryMap && searchEngine.queryMap[query]) {
      const queryData = searchEngine.queryMap[query];
      if (queryData.reasons && queryData.reasons[docId]) {
        reasons = queryData.reasons[docId];
      }
    }
    
    if (reasons && reasons.length === 3) {
      // Display professional 3-part explanation
      explainDiv.innerHTML = `
        <h4>📋 Relevance Summary</h4>
        <div class="relevance-summary">
          <div class="relevance-item">
            <span class="relevance-icon">🎯</span>
            <span class="relevance-text">${escapeHtml(reasons[0])}</span>
          </div>
          <div class="relevance-item">
            <span class="relevance-icon">💼</span>
            <span class="relevance-text">${escapeHtml(reasons[1])}</span>
          </div>
          <div class="relevance-item">
            <span class="relevance-icon">📑</span>
            <span class="relevance-text">${escapeHtml(reasons[2])}</span>
          </div>
        </div>
      `;
      
      // Check if key_sections exist for this query and document
      if (searchEngine.queryMap[query] && 
          searchEngine.queryMap[query].key_sections &&
          searchEngine.queryMap[query].key_sections[docId]) {
        
        const sections = searchEngine.queryMap[query].key_sections[docId];
        
        // Add "What to look for" section
        let sectionsHTML = `
          <div class="divider"></div>
          <h4>🔍 What to Look For in This Document</h4>
          <div class="focus-areas">`;
        
        // Focus areas
        if (sections.focus_areas && sections.focus_areas.length > 0) {
          sections.focus_areas.forEach(area => {
            sectionsHTML += `
              <div class="focus-item">
                <span class="bullet">•</span>
                <span class="focus-text">${escapeHtml(area)}</span>
              </div>`;
          });
        }
        
        sectionsHTML += `</div>`;
        
        // Considerations
        if (sections.considerations && sections.considerations.length > 0) {
          sectionsHTML += `
            <div class="considerations">
              <p class="considerations-title">⚠️ Key considerations:</p>`;
          sections.considerations.forEach(item => {
            sectionsHTML += `
              <div class="consideration-item">
                <span class="arrow">→</span>
                <span class="consideration-text">${escapeHtml(item)}</span>
              </div>`;
          });
          sectionsHTML += `</div>`;
        }
        
        explainDiv.innerHTML += sectionsHTML;
      }
    } else {
      // Fallback to keyword-based explanation for non-predefined queries
      const matches = searchEngine.explainMatch(query, doc);
      
      if (matches.length === 0) {
        explainDiv.innerHTML = `
          <h4>📋 Relevance Summary</h4>
          <p class="no-matches">This document matched based on content relevance.</p>
        `;
      } else {
        // Generate simplified explanation
        const topicTerms = matches.map(m => m.query).slice(0, 4).join(', ');
        explainDiv.innerHTML = `
          <h4>📋 Relevance Summary</h4>
          <div class="relevance-summary">
            <div class="relevance-item">
              <span class="relevance-icon">🎯</span>
              <span class="relevance-text">Matched concepts: ${escapeHtml(topicTerms)}</span>
            </div>
            <div class="relevance-item">
              <span class="relevance-icon">📄</span>
              <span class="relevance-text">Document addresses your query on these topics</span>
            </div>
          </div>
        `;
      }
    }
    explainDiv.classList.remove('hidden');
  } else {
    explainDiv.classList.add('hidden');
  }
}

// UI state management
function showLoading() {
  hideAllStates();
  document.getElementById('loadingState').classList.remove('hidden');
}

function showEmptyState() {
  hideAllStates();
  document.getElementById('emptyState').classList.remove('hidden');
}

function hideAllStates() {
  document.getElementById('loadingState').classList.add('hidden');
  document.getElementById('resultsContainer').classList.add('hidden');
  document.getElementById('emptyState').classList.add('hidden');
}

// Helper functions
function getRankEmoji(rank) {
  const emojis = ['🥇', '🥈', '🥉'];
  return emojis[rank - 1] || '📄';
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}
