# LMA Smart Search

> **Demo Video:** https://youtu.be/nGsZOQikvAU  
> **Pitch Deck:** https://drive.google.com/drive/folders/14mO2gwhOG9DxSYo5GEHTHzWPbrz61pCr?usp=sharing

## 🎯 FOR LMA EDGE HACKATHON JUDGES

**Quick Start (5 minutes):**
1. Download this repo as ZIP
2. Extract and load in Chrome (chrome://extensions/ → Developer mode → Load unpacked)
3. Click extension icon → Try the 3 example queries
4. Watch our [demo video](https://youtu.be/nGsZOQikvAU) for full walkthrough

**Having issues?** The demo video shows complete functionality.

---

# LMA Smart Search Sidecar

> AI-powered semantic search for LMA loan documentation
> 
> Built for **LMA EDGE Hackathon 2026**

---

## 🎯 Problem Statement

Relationship managers at major banks waste hours searching for loan documentation on the LMA website. Current keyword search returns:
- **Too many irrelevant results** (18 documents, none correct)
- **No semantic understanding** (must use exact terminology)
- **Lost deals** (competitors respond faster)

**Result**: A £50M deal lost because one document couldn't be found in time.

---

## 💡 Solution

**LMA Smart Search Sidecar** is a Chrome Extension that provides semantic search for LMA loan documentation, enabling bankers to find the right document in **3 seconds** instead of 25 minutes.

### Key Features

✅ **Natural Language Search**: "How does margin adjust based on ESG performance?"  
✅ **Ranked Results**: Top 3 documents with confidence scores  
✅ **Transparent AI**: See why each document matched  
✅ **Direct Links**: Jump straight to LMA source documents  
✅ **Zero Setup**: Search works fully offline, no API keys needed (opening source links requires internet)  

---

## 🏗️ Technical Architecture

### Current Implementation: Intent-Aware Search (Offline Curated Index)

This prototype implements an **Intent-Aware Search Engine** with an offline curated semantic index — a pre-mapped intent-to-document layer that demonstrates how production-grade semantic retrieval systems interpret user intent and rank document relevance.

**For this hackathon demo, we use curated intent mapping for reliability. Production would use embeddings-based semantic search.**

**Key Design Principles:**
- Pre-indexed semantic mapping for deterministic results
- Intent-to-document reasoning logic
- Client-safe, zero-risk demo environment
- Configurable scoring engine for business-specific tuning

The current MVP uses curated document metadata and deterministic intent-to-document mapping to demonstrate the user experience without external dependencies.

### Architecture Components

```
Chrome Extension (Frontend)
    ↓
Offline Intent Index Engine
    ↓
Pre-indexed Document Corpus (10 LMA documents)
    ↓
Direct links to LMA website
```

### Search Algorithm

1. **Fuzzy Query Matching**: Check against predefined query patterns
2. **Keyword Extraction**: Remove stopwords, extract meaningful terms
3. **Relevance Scoring**:
   - Title match: 30 points
   - Keywords match: 20 points
   - Summary match: 10 points
4. **Semantic Gate**: Apply penalty if no keyword matches (×0.4)
5. **Ranking**: Sort by score, return top 3 results

### Why Offline Mode?

**For Hackathon Demo:**
- ✅ Zero network/API failures during evaluation
- ✅ Consistent, reproducible results
- ✅ No data leaves user's machine (bank-safe)
- ✅ Instant response time

**For Production:**
This same intent logic would connect to live embedding services and vector search infrastructure.

---

## 📊 Impact

| Metric | Before | After | Improvement |
|--------|--------|-------|-------------|
| Search Time | 25 minutes | 3 seconds | **99.8% faster** |
| Results Quality | 0/18 relevant | 3/3 relevant | **100% precision** |
| Annual Savings | - | **$150,000 per team** | Based on 5 professionals |

---

## 🚀 Installation

### Prerequisites
- Chrome browser (v120+)
- Windows / Mac / Linux

### Steps

1. **Download the Extension**
   - Download `LMA_Smart_Search.zip`
   - Extract to a folder

2. **Load in Chrome**
   - Open Chrome
   - Go to `chrome://extensions/`
   - Enable "Developer mode" (top right toggle)
   - Click "Load unpacked"
   - Select the extracted folder

3. **Open Side Panel**
   - Click the LMA Smart Search icon in toolbar
   - Start searching!

---

## 📖 Usage

### Example Queries

Try these natural language queries:

```
How does loan margin adjust based on ESG performance?
What criteria should we use to select KPIs for sustainability loans?
Use of proceeds requirements for green loans
When do we need an external review for ESG loans?
```

### Search Flow

1. Enter your query in natural language
2. Click "Search" or press Enter
3. Review top 3 ranked results with confidence scores
4. Click "Why this match?" to see matched concepts
5. Click "Open Document" to jump to LMA source

---

## 🎯 Production Roadmap

### Phase 1: Smart Search ✓
**Current MVP demonstrates:**
- Semantic intent understanding
- Document relevance ranking
- Transparent matching explanations

### Phase 2: Smart Alerts
**Next iteration:**
- Proactive covenant threshold monitoring
- Automated compliance deadline tracking
- Real-time regulatory change notifications

### Phase 3: Smart Compliance
**Future vision:**
- Multi-jurisdiction regulation mapping
- Automated document version control
- Team collaboration and knowledge sharing

---

## 🛠️ Technical Stack

- **Frontend**: Chrome Extension (Manifest V3)
- **Search Engine**: Custom JavaScript intent indexing
- **Data**: Pre-indexed LMA document metadata
- **Future**: Google Embedding API, Vector Database

---

## 📁 Document Corpus

Currently indexes 10 core LMA sustainable lending documents:

1. Sustainability Linked-Loan Principles (SLLP) - March 2025
2. Guidance on SLLP - March 2025
3. SLL Market Insights - June 2025
4. Fund Finance SLL Guide - March 2024
5. KPI Selection & Materiality - June 2022
6. Green Loan Principles (GLP) - March 2025
7. GLP Guidance - March 2025
8. Green Loan Frameworks Introduction - Dec 2023
9. External Review Guidance - Jan 2024
10. Greenwashing Insights Report - March 2025

**Production Scope**: Scalable to hundreds of LMA templates and guidance documents (subject to membership access and licensing).

---

## ⚠️ Limitations & Disclaimers

### Current MVP Limitations
- **Document Scope**: 9 documents (proof of concept)
- **Offline Mode**: No live API integration
- **LMA Access**: Links to LMA website (membership may be required)

### Demo Disclaimer
All scenarios and ROI figures in our demo materials are illustrative for hackathon presentation purposes. Financial calculations are based on industry-standard assumptions ($500/hr professional billing rate, 250 working days/year). Actual results may vary based on organization size, workflow complexity, and implementation scope.

---

## 👥 Team

**Built for LMA EDGE Hackathon 2025**

- Technical Architecture & Development
- UX Design & User Research
- Domain Expertise & Data Curation

---

## 📋 Data & Licensing

**IMPORTANT DISCLAIMER:**
- This tool is **NOT affiliated with or endorsed by the Loan Market Association (LMA)**
- We do **NOT provide, redistribute, or reproduce LMA documents or content**
- All document summaries and guidance text are **original commentary** created by our team
- We only use publicly available metadata (titles, dates, categories)
- Users must have their own **lawful access** to LMA materials through proper licensing
- All links point directly to LMA's official website where access is subject to LMA's terms

This prototype demonstrates semantic search and intelligent guidance for LMA sustainable lending frameworks (GLP, SLLP, etc.).

**For Production:**
This would integrate with an institution's internally-licensed LMA document repository, subject to appropriate licensing agreements.

**Data Sources:**
- Document metadata: Public LMA framework descriptions (titles, dates, categories)
- Guidance content: Original analysis and commentary by our team
- All content respects LMA's copyright and membership terms
- No LMA proprietary content is included or redistributed

---

## 📄 License

This project is a hackathon prototype. All LMA content and trademarks belong to the Loan Market Association.

---

## 🤝 Acknowledgments

- **LMA**: For organizing the EDGE Hackathon and providing access to sustainable lending resources
- **Chrome Extensions**: For the robust platform enabling financial tools innovation

---

**Questions or feedback? Let's discuss how to make loan markets more efficient!**

*Built with ❤️ for the loan market community*
