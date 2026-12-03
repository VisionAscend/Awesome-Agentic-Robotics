# RobotWorld v1 full-text audit

I read the 62-page versioned text from the abstract through the references and Appendices A–H. The JSON retains the title, release date, version, and GitHub metadata from the existing catalog. The star count is the catalog's recorded value. [Versioned primary text](https://arxiv.org/abs/2610.10409v1)

## Harness and scoring

Sections 3–5 and Appendices A–D describe 84 simulated tasks from 20 source projects and one scored episode per model–task pair. All 420 retained runs used direct robot tools with environment-side code control disabled. Where permitted, agents could analyze observations offline while physics paused. Native controller assistance and available observations varied by task. The checker evaluates task state and events independently of the agent's completion claims. [Versioned primary text](https://arxiv.org/abs/2610.10409v1)

Appendix B.6 documents the separate physical and non-action budgets. Auxiliary calls, zero-step robot requests, and otherwise action-free completed turns count toward the non-action budget. Executed control steps reset only the consecutive counter. The standard consecutive limit is 15, with task-specific total limits of 30, 60, or 120. Volleyball 1v1 uses 20 consecutive and 150 total. The paper reports that the standard total-budget tiers were calibrated from Astra interaction records and applied across models. [Versioned primary text](https://arxiv.org/abs/2610.10409v1)

## Outcomes and trace evidence

Table 3, Appendix D's task inventory, and Appendix G's overlap matrix give retained totals of 16/84 for Astra, 13/84 for Opus 5.5, 2/84 for Kimi K3, and 1/84 each for DeepSeek V4.1 Flash and Gemini 3.8 Flash. Astra and Opus share eight successes, and their combined 21 tasks include every other model's successes. These single-episode outcomes describe the evaluated simulation suite. Appendix G identifies possible provider, collection-time, and build-metadata confounders. [Versioned primary text](https://arxiv.org/abs/2610.10409v1)

Sections 6.3 and 6.5 compare first-block placement and retraction in ordered stacking. Astra reached that milestone in 23 tool calls and 270 control steps. Opus 5.5 used 46 calls and 268 steps. Appendix H.4 shows that Opus reached the 30-event total non-action limit at step 313. The historical terminal result recorded success at step 602, while completed merged events extend through step 601. The retained score is failure at step 313. Appendix H.5 identifies 21 adjudicated records, including three historical successes scored as failures at earlier boundaries. Appendix H.2 also records a DeepSeek episode that reached its consecutive limit with zero robot requests and zero control steps. Its ledger charged 15 units, and the visible trace contains 14 auxiliary events. [Versioned primary text](https://arxiv.org/abs/2610.10409v1)

Appendices E–F link selected decisions to tool receipts and checker outcomes. In Gemini's conveyor run, an unreachable lift left the counter at step 501. A lower target advanced it to 508, and the run succeeded at 511. These cases illustrate individual execution patterns. Section 7 limits the findings to simulation, with physics paused during inference and no repeated-trial reliability estimate. [Versioned primary text](https://arxiv.org/abs/2610.10409v1)
