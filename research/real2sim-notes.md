# Robotics real-to-sim literature search

The search window was January 1 through December 3, 2026, inclusive. Dates in the dataset use the first arXiv submission in UTC. Each link pins the latest observed arXiv revision within the window. Titles and revision histories came from arXiv abstract records. Methods and evaluation details were checked in the corresponding full-text PDFs.

## Discovery and inclusion

Web searches targeted arXiv with combinations of robotics, real-to-sim, real2sim, real-to-sim-to-real, digital twin, manipulation, and locomotion. Additional searches used month-specific arXiv prefixes and matched project names to author project pages and repositories. Results were deduplicated by arXiv ID.

The dataset includes studies whose central contribution derives an executable robotics scene or interaction model from physical observations and evaluates it on a robotics task or replay. Physical deployment is optional for real-to-sim studies. Hardware transfer claims require reported hardware evidence. The search was targeted and the ten records are a verified set rather than an exhaustive census.

GitHub stars are snapshots of the public repository API's `stargazers_count` on December 3, 2026. Null fields indicate that no matching public project repository and star count were verified during this search. The Real2Gym count refers to its main reconstruction repository. The separately published R2G_Agent repository had six stars.

## Exclusions and unresolved candidates

- ZeroScene (2509.23607), NeuralTouch (2510.20390), and RoboManipBaselines (2509.17057) fall outside the first-arXiv-submission window.
- ARTiS (2609.03362) lists real-to-sim as future work.
- GHOST (2608.29080) reconstructs a visual workspace for teleoperation. Its search result described no executable physics twin for task learning or replay.
- DRHeC (2609.36779) focuses on camera calibration using real-to-simulation image translation. SPLIT (2604.24449) focuses on tactile sensor simulation. Both are adjacent to the interactive scene and task scope used here.
- R2SGen (2609.23342) addresses scenario-program synthesis. Its robotics task evidence was not established during screening.
- The [candidate follow-up](supplement-notes.md) includes DexAgent and Video2DoorTraversal after full-text review and excludes MATTERIX because it was released in 2025. The two additional rows are in `supplement.json`.
