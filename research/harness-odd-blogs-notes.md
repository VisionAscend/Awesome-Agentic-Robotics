# Odd-index web report audit

Indices are zero-based positions in `harness.json`. The JSON uses the same fields as `harness-even.json`. Publication dates come from the reports. Repository star counts are carried over from the December 3 snapshot in the original harness audit.

## 1 · Claude plays robotics

Anthropic lists July 9, 2026 as the publication date. I read the report through the reproducibility subsection, including the appendix, latency discussion, trial counts, and figure captions. I checked the LIBERO and MolmoAct project material for the distinction between benchmark tasks and the pretrained policy. The 40-task comparison uses five seeds per task, and the novel-task comparison uses 12 seeds per task. The policy-supervision results concern simulation. The physical Go2 runs are separate navigation vignettes. [Anthropic report](https://www.anthropic.com/research/claude-plays-robotics) · [LIBERO](https://github.com/Lifelong-Robot-Learning/LIBERO) · [Ai2 MolmoAct](https://allenai.org/blog/molmoact)

## 3 · GPT-6 Astra on robotic manipulation

Robocurve dates the report September 4, 2026. I read the scoring rubric, results and trial table, technical specifications, and limitations. I cross-checked the reused Fable results against the September 3 report and examined the Inspect Robots project and a linked Astra bowl transcript. The puzzle used rig 4 for all models. The bowl used rig 1 for Astra and rig 3 for Fable. Astra ran two days after Fable, and grading was unblinded. The evidence uses the reported completion counts and treats the bowl result as a comparison across setups. [Astra report](https://openai.robocurve.org/gpt-6-astra/) · [Fable report](https://anthropic.robocurve.org/fable-5.1/) · [Inspect Robots](https://github.com/robocurve/inspect-robots) · [Astra trial transcript](https://openai.robocurve.org/gpt-6-astra/runs/transcripts/rig-1_6b47f3c6)

## 13 · One agent, 84 robot tasks

The V1 post gives October 4, 2026 as publication and November 27 as its update. The companion paper was submitted October 7. I read the V1 post through the limitations, including the setup, results, trajectories, and budget discussion. I checked the project results and task gallery and cross-checked the cited recovery sequence against the companion paper’s trajectory analysis and task profile. The paper records the rejected camera command at step 196 and native success at step 323. This example represents one retained simulation episode. [RobotWorld V1 post](https://robotworldai.github.io/blog/v1/) · [Project results](https://robotworldai.github.io/) · [Companion paper](https://arxiv.org/html/2610.10409v1) · [Submission history](https://arxiv.org/abs/2610.10409v1)

The supporting review covered the reported comparisons and the cited trajectory. It did not replay all recordings or audit every raw trial log.
