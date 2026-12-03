# Selection and ranking

The catalogue uses first public release to determine eligibility. For an arXiv paper, the v1 submission date determines inclusion while the version field identifies the text used to write the entry. A dated author or lab post can qualify on its own. Each researcher reads the primary text before writing the insight and supporting evidence. Each entry belongs to the section most closely aligned with its contribution.

| Section | Question for inclusion |
| --- | --- |
| Harness | How does an embodied system use a VLM to choose, execute, monitor or revise actions? |
| Simulation | How does a system reconstruct the real world for simulation, transfer behavior to hardware, or complete both steps? |
| RL | Which decisions, actions or rewards does reinforcement learning change in an embodied agent using vision and language? |

The score adds two terms. Recency contributes 60 × days since 1 January / 336. Repository attention contributes 40 × min(1, log(1 + stars) / log(1001)). A missing count contributes zero and appears as unavailable. Applying the same formula to each section makes the default ordering reproducible. Repository age, shared codebases and whether authors released code all affect the attention measure.

## Editorial references

Two 2026 robotics collections informed the navigation review. The world-model collection divides papers by the role the model plays and gives each family a place in its table of contents. The memory collection pairs a visual introduction with a taxonomy and application-specific sections. This catalogue uses task-oriented sections and keeps paper-level insights alongside their evidence. The comparison samples two projects and cannot establish a ranking across all Awesome repositories.

- [Awesome World Models for Robotic Policy Learning](https://github.com/NTUMARS/Awesome-World-Model-for-Robotics-Policy)
- [Awesome Memory for Robotics](https://github.com/Everloom-129/Awesome-Memory-for-Robotics)
