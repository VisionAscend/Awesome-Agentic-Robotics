# Harness full-text audit for indices 0 and 4

Indices are zero-based positions in `harness.json`. I read the cached versioned texts through their final appendices and verified the dates against arXiv submission histories. The JSON uses first-submission dates and preserves the catalog's GitHub fields.

## 0 · PLanAR

I read the 29-page v4 paper, including Appendix A on implementation and Appendix B.1–B.8 on scoring, module evaluation, ablations, baselines, and deployment. Section 4.3 and Figure 6(a) describe the Franka ablation. All three configurations share the VLM, perception stack, robot, and skill library. After a human removes the second grasped fruit, PLanAR detects the missing grasp effect and completes the task. Both open-loop configurations continue from the stale state. Appendix B.7 and Figure 27 document a separate comparison with TiPToP, including a detected failure on the first retry. Appendix B.4–B.5 describes the recovery and runtime trade-off under deliberate disturbances. [Versioned primary text](https://arxiv.org/pdf/2602.01662v4)

Section 4.2 and Figure 5 support the catalog's lab-to-kitchen decline for both pipelines. That comparison uses a task progress score and retains only the final goal check. Appendix B.3 confirms 61 action-checker instances from real rollouts across seven scenes and five tasks, with three trials per model. This module evaluation is separate from both the disturbance ablation and the environment comparison. [Versioned primary text](https://arxiv.org/pdf/2602.01662v4)

arXiv records the first submission on February 2, 2026 and the v4 revision on May 31, 2026. [Submission history](https://arxiv.org/abs/2602.01662v4)

## 4 · Show-Harness

I read the 30-page v1 report, including Appendix §7.1–7.4 on fine-tuning, demonstration data, qualitative comparisons, and runtime prompts. Section 3.2 and Appendix §7.4 describe the shared action vocabulary and interpreter. Appendix §7.2 confirms that the real-robot demonstrations were recorded with 2 cm translation steps. Section 5.3.1 and Figure 6 agree that fine-tuned Qwen3.5-2B improved from 40% to 65% on block stacking and peg insertion when the test-time step fell to 1 cm. They give different endpoints for zero-shot Gemini 3.1 Pro (82% in prose and 80% in the figure) and different π0.5 results (18% and 62% in prose, 15% and 60% in the figure). The paper also gives 95% for fine-tuned video-conditioned in-context learning in §5.3.2 and 90% for each demo source in Figure 6. [Versioned primary text](https://arxiv.org/pdf/2609.10522v1)

Section 5.1 specifies ten randomized trials per task by default and a 50-step cap for the main real-robot protocol. Section 5.3.1 gives no separate trial count for the fine-grained control comparison. Section 5.2 and Table 2 distinguish zero-shot embodiment transfer by swapping the interpreter from the fine-tuned experiment, whose policy trains on demonstrations from both arms. [Versioned primary text](https://arxiv.org/pdf/2609.10522v1)

arXiv records v1 on September 9, 2026. The public repository showed 662 stars at verification, matching the catalog. [Submission history](https://arxiv.org/abs/2609.10522v1) · [Repository](https://github.com/showlab/Show-Harness)
