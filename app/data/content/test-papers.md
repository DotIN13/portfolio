# Gemini Processing Pipeline for Education

This specialized pipeline processes Chinese exam papers (encompassing K-12, Kaogong, and Kaoyan data formats) utilizing comprehensive foundational LLM extraction loops. This architecture systematically manages input synchronization, LLM question parsing, algorithmic answer mapping, and static JSON output processing.

## Overall Pipeline Design

The system organizes unstructured OCR testing structures across **four critical execution modules**:

1. **Input Asset Parsing (`copy_files.sh`)**
   Rigorously synchronizes raw OCR text scans across explicit bounding directories (e.g. separating distinct `questions` nodes from standalone `answers` nodes).

2. **Core Feature Extraction (`extract_questions.sh`)**
   Leverages `gemini-2.5-pro` logic mapped over `extract_questions.jinja` templates. Processing natively bridges up to 24 parallel worker threads to force high-throughput document breakdown.

3. **Answer Indexing & Matching (`match_answers.sh`)**
   Executes cross-referencing prompts driving the LLM to structurally stitch raw extracted problems directly against their detached grading outputs.

4. **Aggregate Post-Processing (`postprocess_gemini.sh`)**
   Dynamically weaves the validated question-answer tuples mapping directly against standard `COMPETITION_MINI_TEST` structural bounds, caching the time-stamped distribution directly to the HPC filesystem.
