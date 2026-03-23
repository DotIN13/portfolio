# CHORUS - Knowledge Lab RAG System

CHORUS (Comprehensive Hybrid Orchestrated Retrieval and Understanding System) is an AI-powered knowledge assistant built specifically for the Knowledge Lab at the University of Chicago. It combines structured registry data with semantic document search to natively answer complex questions about lab members, projects, funding streams, compute resources, and publications.

## System Architecture

At its core, CHORUS orchestrates multiple distinct retrieval and processing pipelines to achieve highly accurate answers without hallucinating factual registry data.

1. **Hybrid Retrieval Mechanics**: The system dynamically combines semantic embedding vectors (FAISS matching over `all-MiniLM-L6-v2`) with traditional keyword statistical searches (BM25) over an index of 11,000+ chunks.
2. **Specialized Registry Module**: Before running semantic similarity matching against loose PDFs, CHORUS triggers a structured lookup sequence checking static JSON tables covering 71 lab members, 482 publications, and explicit server allocation states (e.g., Midway3 / Slurm GPU clusters).
3. **Cross-Encoder Reranking**: The initial batch of search results are surgically re-ranked using a neural `MiniLM-L6` cross-encoder to refine contextual relevance before finally pushing the context payload up to the foundational LLM (Claude) for natural language reasoning.

![System Diagram](/projects/chorus/AutoReports/api_comparison.png)
*Figure 1: High-level visual map of the CHORUS architecture detailing hybrid search pipelines vs. explicit registry lookups.*

## Advanced Query Capabilities

The application isn't just a basic RAG system; it's optimized specifically for Academic taxonomy mapping. 

It explicitly detects and handles overlapping queries like *"UChicago researchers in network science"*, parsing the location constraint, navigating topic aliases (automatically mapping abbreviation queries like "NLP" structurally back to "Natural Language Processing"), and applying mathematical diversification scaling (MMR) to guarantee semantic spread across returned results.

**Latency Note:** While standard semantic similarity executes in under `<1ms`, the full end-to-end framework (including LLM reformulation, neural re-ranking, and final Claude generative output) averages robustly around `~6.0s` in production.
