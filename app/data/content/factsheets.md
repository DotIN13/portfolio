## Overview

The **Product Datasheet and Patent Analysis Toolkit** is a comprehensive collection of Python-based pipelines engineered to parse, extract, and analyze structured technical capabilities from complex product datasheets and U.S. utility patents. The primary objective is to intelligently identify relevant patents associated with specific hardware products by combining scalable semantic search and advanced Large Language Models (LLMs).

The infrastructure is formally organized into several distinct workflows and scalable data utilities.

## Core Workflows

There are three primary analytical workflows in this repository. The recommended architectural path for identifying precise patent relevance is the unified **Embedding Filtering + LLM Matching Pipeline**.

### 1. Embedding Filtering & LLM Matching Pipeline
This is a powerful, two-phase pipeline natively designed to accurately surface and analyze the patents most relevant to a specific product's technical claims.

* **Phase 1: Semantic Similarity Filtering**
  This initial step converts both the product datasheet text and thousands of patent abstracts into numerical vector representations (embeddings) utilizing `vLLM` (currently deployed with the `Qwen-Embedding-0.6B` model). By calculating the geometric cosine similarity between these multidimensional embeddings, the pipeline efficiently filters a massive patent portfolio down to a highly ranked shortlist of semantically relevant patents for each hardware product.

* **Phase 2: Detailed LLM Matching**
  The second phase processes the filtered shortlist. For each product-patent pair, the pipeline directly feeds the original product datasheet PDF and the corresponding patent abstract into an advanced reasoning LLM (e.g., `GPT-5-mini`). The LLM runs a deep contextual analysis to determine the exact nature of the technological relationship, outputting a structured JSON object detailing its rigorous logical reasoning.

### 2. Standalone Capability Extraction
This modular pipeline focuses exclusively on extracting structured technical specifications from dense product datasheet PDFs. It utilizes multimodal AI endpoints via OpenRouter to visually and textually parse the documents—reading surrounding text, nested architecture tables, and complex electronic figures—to securely return key engineering attributes (e.g., "Logic Elements," "Max Frequency," "Memory Size") in a sanitized JSON format. This proves invaluable for dynamically building structured databases of hardware features from unstructured PDFs.

### 3. Experimental Keyword Filtering
Serving as a high-speed alternative to geometric semantic embeddings, this experimental script extracts specific two-word phrases (bigrams) from a product's designated "innovation keywords." It then executes a rapid lexical text search across the patent abstract database. While it processes significantly faster, it explicitly trades the deep semantic nuance of the embedding pipeline for raw computational throughput.

## Supporting Infrastructure

### Massive-Scale Patent Database
To process devastatingly large volumes of US patent data without overwhelming system memory constraints, this bespoke helper utility aggregates and compiles various raw source TSV files (containing chronological metadata, formal abstracts, and specialized technical descriptions) into a highly indexed, centralized SQLite database. The auxiliary scripts across all other modules automatically utilize the `PatentRetriever` class provided here to cleanly execute hyper-efficient queries for patent information by ID.
