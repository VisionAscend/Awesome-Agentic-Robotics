# Awesome Agentic Robotics

[Explore the interactive catalogue](https://visionascend.github.io/Awesome-Agentic-Robotics/) · [Harness](#harness) · [Simulation](#simulation) · [RL](#rl)

A reading guide to how robots use vision-language models to act, how simulation transfers to hardware, and where reinforcement learning improves embodied policies.

## Where to start

| If you are asking… | Start here | What to look for |
| --- | --- | --- |
| How does a robot keep track of a target after it moves? | [Robo-Harness K1](https://arxiv.org/abs/2609.29389v2) | The tracking ablation isolates a narrower question than the comparison between the two complete interfaces. |
| How can a video of a real door help a robot open it? | [Video2DoorTraversal](https://arxiv.org/abs/2608.20251v1) | Follow the door dimensions and handle pose into the simulator, then examine which skills transfer back to hardware. |
| What happens when the scene changes while a policy is still computing? | [Real-time VLA policies](https://arxiv.org/abs/2609.18207v1) | Trace how the latest observation changes an action chunk and how the critic chooses which version the robot executes. |

## Reading the rankings

Scope: first public release from 1 January through 3 December 2026. Each section ranks entries by a fixed score: up to 60 points for publication date (linear across the window) and up to 40 for verified project GitHub stars (logarithmic, capped at 1,000). Missing star counts contribute zero points. Stars measure repository attention and can favor established software. See the linked primary sources for experimental conditions.

## Harness

### [RoboHarness: Minimal Coding Harness, General Robot Agents](https://arxiv.org/abs/2610.14018v3)

2026-09-29 · arXiv v3 · Score 84.98 · [554 GitHub stars](https://github.com/BinceQu/RoboHarness)

A shared workspace gives coding agents editable perception and control scripts above each robot’s joint-level interface. Pooling trajectories across robots and toolsets improved held-out manipulation scores.

In the supervised fine-tuning ablation, pooling five sources spanning Panda, ARX X5 and R1 Pro (about 200 million tokens) raised the RoboDojo score from 0.151 to 0.226 and RoboCasa365 success from 20% to 34% relative to single-split training. In separate final tests, RoboCoder-27B scored 43.27 on BEHAVIOR and 31.64 on RoboDojo, with 46% success on RoboCasa365.

### [The frontier of robot use is moving](https://robotworldai.github.io/blog/v1.1/)

2026-11-30 · RobotWorld Blog V1.1 · Score 83.07 · [58 GitHub stars](https://github.com/robotworldai/robotworld)

RobotWorld’s ball-catching example suggests that post-contact stabilization can determine whether a seemingly successful interception earns a pass.

In the reported Franka trajectories, GPT-6 Astra moved the cup toward the interception but the ball bounced off the rim. GPT-6.2 Astra followed the ball through contact, braked and leveled the cup, and kept the ball inside through the verifier’s final check. This is a comparison of individual trajectories.

### [GPT-6 Astra on robotic manipulation](https://openai.robocurve.org/gpt-6-astra/)

2026-09-04 · Article; Inspect Robots 0.58.0 · Score 82.57 · [791 GitHub stars](https://github.com/robocurve/inspect-robots)

The reported bowl-placement advantage did not carry over to precision insertion on the shared puzzle rig.

Astra completed 19 of 20 physical YAM bowl trials versus 8 of 20 for Fable 5.1. Both completed 2 of 20 puzzle insertions. The bowl runs used different rigs and separate batches, and operators knew the model identities when grading.

### [Show-Harness: Just a VLM Agent Can Play Robots](https://arxiv.org/abs/2609.10522v1)

2026-09-09 · arXiv v1 · Score 82.44 · [662 GitHub stars](https://github.com/showlab/Show-Harness)

An embodiment-specific interpreter lets a VLM keep the same action vocabulary when the robot needs finer motion.

On block stacking and peg insertion, reducing the translation step from 2 cm to 1 cm at test time raised fine-tuned Qwen3.5-2B success from 40% to 65% without retraining. Zero-shot Gemini 3.1 Pro improved from 60% to 80% in Figure 6, while §5.3.1 reports 82%.

### [Comparing Fable 5.1 to Fable 5 on robotic manipulation](https://anthropic.robocurve.org/fable-5.1/)

2026-09-03 · Article; Inspect Robots 0.58.0 · Score 82.39 · [791 GitHub stars](https://github.com/robocurve/inspect-robots)

Stage scoring locates the main bottleneck at different points in the two tasks: grasping the block and seating the puzzle piece.

The 80 trials used a five-stage human rubric and alternated the models within each task. Fable 5 stopped at contact in 13 of 20 bowl trials, while Fable 5.1 brought the puzzle piece above the groove in 11 trials that still fell short of insertion.

### [Fewer Tokens, Better Action: GPT-6 Astra Robot Agents with 14% Higher Success Rate but 65% Fewer Tokens](https://arxiv.org/abs/2610.01939v2)

2026-10-01 · arXiv v2 · Score 82.29 · [327 GitHub stars](https://github.com/DAGroup-PKU/PyRUA-Lean)

A persistent Python runtime lets the planner compose robot primitives, check outcomes, and retry within one model turn. It returns only the feedback the cell requests.

Across 700 paired simulated instances under equal LLM-call budgets, GPT-6 Astra with the same underlying primitives achieved 71.7% success through Python cells versus 63.1% through RPent tool calling. On instances both agents solved, mean calls fell from 17.0 to 8.7 and mean input tokens from 788k to 276k. GRPO on 45 LIBERO-PRO instances lifted Qwen3.5-4B from 18.8% to 44.1% on 655 unseen instances, compared with 29.2% for the untrained Qwen3.5-27B under the same evaluation protocol.

### [An Unexpected Robot Policy: Early Evaluations of GPT-6 Astra on RoboDojo and Beyond](https://arxiv.org/abs/2609.24170v2)

2026-09-21 · arXiv v2 · Score 80.95 · [353 GitHub stars](https://github.com/RoboProbe/RoboProbe)

Astra selects end-effector targets from RGB and robot state while non-learned code plans and executes joint motions. Its RoboDojo-Sim lead comes from Open and Generalization tasks, with only 4.00% success on Precision.

Across 42 tasks at 50 episodes each, Astra recorded 472/2,100 full successes and led the September 10 snapshot of 40 public policies with a five-axis average of 28.97 Score and 22.48% success. DM0.5 scored 24.90 and 19.34% on those metrics. The language models received wiki-derived task recipes that the public policies did not receive in their leaderboard runs.

### [RoboICL: Embodied In-Context Learning with GPT-6 Astra](https://arxiv.org/abs/2609.34261v1)

2026-09-28 · arXiv v1 · Score 80.92 · [283 GitHub stars](https://github.com/Mosi-AI/RoboICL)

Retaining observations, actions, and execution receipts at fixed points in the rollout gives a frozen VLM access to earlier task stages alongside the latest feedback.

On four RoboDojo development tasks with five layouts each, anchored memory scored 80.25 mean progress versus 73.50 when retaining the first and 11 most recent interactions, with the same demonstration and memory budgets. In a separate 30-task leaderboard comparison, RoboICL scored 50.64 versus 33.68 for the strongest published baseline, using zero demonstrations on Open and one elsewhere, with seven waived tasks scored zero.

### [Spotter: Let the Embodied Model Lead, and the VLM Reflect for It](https://arxiv.org/abs/2609.36808v2)

2026-09-29 · arXiv v2 · Score 79.93 · [231 GitHub stars](https://github.com/zqc3117/Spotter)

A local screener can monitor a frozen robot policy while it runs. A VLM judge checks flagged windows, repairs confirmed failures with motion primitives, and checks the result after handing control back.

Across 1,200 RoboCasa episodes per policy and configuration at a matched step budget, GPT-6 Astra with one retrieved demonstration raised Cosmos Policy success from 67.9% to 73.5% and π0.5 from 64.3% to 71.8%. In a separate 150-episode RoboTwin 2.0 Hard comparison, Spotter and a GPT-6 Astra-led baseline both reached 56%, with mean times of 72 s and 155 s per successful episode, respectively.

### [Toward Agentic Robotics: A Large-Scale Study of Harness Design for Robot-Use Agents](https://arxiv.org/abs/2611.34778v1)

2026-11-25 · arXiv v1 · Score 79.93 · [39 GitHub stars](https://github.com/google-research/x-as-policies)

VLM-written closed-loop code can add memory and steer frozen action policies through distribution shifts. After refinement on training episodes, the code can run without test-time VLM calls.

After eight refinement rounds, Opus-authored Offline X-Harness scored 89.7% on RoboMME versus a 50.0% standalone rerun using the memory MME-VLA checkpoint. The harness had access to the target-marked sub-goal variant. On LIBERO-PRO, success rose from 58.6% to 95.4% across four shifts with the same π0.5 checkpoint. On standard LIBERO, it moved from 97.2% to 96.1%.

### [RoboHarness-RL: Agentic Reinforcement Learning for VLM-Based Robot Manipulation](https://arxiv.org/abs/2611.32016v1)

2026-11-24 · arXiv v1 · Score 77.03 · [24 GitHub stars](https://github.com/aim-uofa/RoboHarness-RL)

Multi-turn reinforcement learning after supervised imitation improved how Qwen3.5-9B used fixed robot tools, reducing ineffective repeat calls and increasing recovery after execution failures.

Within LiteHarness on matched held-out episodes, SFT to SFT plus RL raised success from 78/250 to 110/250 on clean RoboTwin 2.0, from 66/250 to 95/250 on randomized RoboTwin, and from 462/800 to 586/800 on LIBERO-Pro. Ineffective repeat calls fell from 10.4% to 2.8% on clean RoboTwin. RoboTwin training used clean scenes only.

### [Are Frontier VLM Agents Ready to Be Robot Generalists? An Empirical Study with the Embodied Agent Arena](https://arxiv.org/abs/2610.00854v3)

2026-10-01 · arXiv v3 · Score 76.47 · [119 GitHub stars](https://github.com/embodied-agent-arena/embodied-agent-arena)

A source-native harness can track code execution, ordered subgoals, and verified task completion independently. Resuming code execution can leave the physical prerequisite for the next action unmet.

Across 100 CALVIN episodes, 65 had a code-execution error. Of those 65, 62 later ran code without error and three subsequently passed the native verifier for all five ordered goals. Across all episodes, 60 reached the first goal, 18 reached the fourth, and nine finished the sequence. The ten models ran the same assigned sequences with observation schedules and budgets that varied by evaluation batch.

### [MotorMind: Scaffolding General Vision Language Models for Zero-Shot Robot Manipulation](https://arxiv.org/abs/2609.38078v1)

2026-09-29 · arXiv v1 · Score 76.30 · [123 GitHub stars](https://github.com/Motor-Mind/MotorMind-Code)

A VLM proposes short batches of Cartesian and gripper commands for a deterministic controller. A concurrent monitor can cancel queued commands at the next action boundary, and fresh observations and measured robot state guide verification, retries, and replanning.

On LIBERO-PRO, Qwen3.8-Flash-Next MotorMind achieved 66.7% success across 60 base episodes and 53.8% across 240 perturbed episodes, versus 13.3% and 19.2% for CaP-X, the strongest evaluated zero-shot baseline. Removing replanning reduced base success to 36.7% in the component ablation. On the physical xArm6, MotorMind completed 114/120 placements across direct instructions and human disturbance.

### [Contact Harness: Enabling VLM Agents to Perform Contact-Rich Manipulation](https://arxiv.org/abs/2611.29377v1)

2026-11-22 · arXiv v1 · Score 73.71 · [14 GitHub stars](https://github.com/NTUMARS/ContactHarness)

Task prompts guide a frozen VLM to interpret visual, force, and available tactile cues between moves. Impedance control and force limits regulate contact during each move.

Across six MuJoCo tasks with ten shared starts each, GPT-6 Astra with Contact Harness succeeded on 58/60 (96.7%), versus 41/60 (68.3%) for fine-tuned ForceVLA. In four contact-task ablations with force criteria, success was 38/40 with the full system, 33/40 with wrench readings hidden from the agent, 17/40 without textual skills, and 25/40 without compliant execution or force limits. On real robots, Astra fully seated 136/150 Rokae connectors across 15 types and completed 40/40 wiping, writing, peeling, and pivoting trials across Rokae and Franka.

### [RobotWorld: Benchmarking Multimodal Agents for Robot Use Across Diverse Tasks and Embodiments](https://arxiv.org/abs/2610.10409v1)

2026-10-07 · arXiv v1 · Score 73.43 · [58 GitHub stars](https://github.com/robotworldai/robotworld)

The harness bounds physical execution and non-action interactions separately, so agents can exhaust the interaction budget even when they have control steps left.

With environment-side code control disabled, five models had one scored episode on each of 84 simulated tasks. Astra solved 16/84 and Opus 5.5 solved 13/84. At least one model solved 21/84. In ordered stacking, Opus 5.5 reached the 30-event non-action limit at control step 313 and scored a failure. Its historical run continued and completed the stack at step 602.

### [One agent, 84 robot tasks](https://robotworldai.github.io/blog/v1/)

2026-10-04 · V1; updated 2026-11-27 · Score 72.89 · [58 GitHub stars](https://github.com/robotworldai/robotworld)

RobotWorld’s trajectory examples show how execution feedback can lead an agent to change its next command and recover from a failed motion.

In one simulated charger insertion, Astra repositioned the idle arm after a camera rotation was rejected, retried the rotation successfully, and later completed insertion. RobotWorld scored one selected episode per model and task with a hidden binary evaluator. Reasoning effort and non-action budgets varied across batches.

### [JustRUA: A Controlled Study of GPT-6 Robot-Use Agents](https://arxiv.org/abs/2611.16009v1)

2026-11-11 · arXiv v1 · Score 72.48 · [16 GitHub stars](https://github.com/ZefanW/JustRUA)

With GPT-6 Astra fixed, retaining episode images and executing at most 20 control steps per motion improved RoboDojo scores. Predicted depth reduced empty grasps, and the final configuration combined pixel-to-3D code with a higher decision allowance.

On 111 fixed RoboDojo episodes covering all 42 tasks, the official L3 harness scored 29.7, full history with the 20-step motion cap scored 38.0, and JustRUA scored 50.3. Adding RGB-predicted depth after compact gripper readings reduced empty grasps from 41 to 16 over the 42 first-round episodes. The 50.3 figure measures progress with partial credit on the study subset, and the official protocol uses 2,100 episodes.

### [Robo-Harness K1: Harnessing Robot-Use Agents via Perception Augmentation](https://arxiv.org/abs/2609.29389v2)

2026-09-24 · arXiv v2 · Score 67.38 · [30 GitHub stars](https://github.com/Robo-Harness/k1)

Automatically refreshing depth-backed visual anchors after each move keeps spatial measurements available for the next correction.

On 30 matched LIBERO-PRO episodes with Gemini 3.7 Flash, removing cross-frame tracking reduced success from 21/30 to 12/30. The agent issued zero explicit tracking requests in the analyzed runs. In a separate 60-case comparison of the complete interfaces, K1 raised Gemini from 10/60 to 43/60 and GPT-6 Astra from 38/60 to 56/60.

### [ArbiterVLN: Bounded Test-Time Arbitration for Vision-and-Language Navigation](https://arxiv.org/abs/2612.01567v1)

2026-12-01 · v1 · Score 66.00 · [2 GitHub stars](https://github.com/HYW1083/ArbiterVLN)

A Move Critic estimates actions remaining to reach the goal, and a Stop Critic predicts successful termination. Both learn from simulator-labeled rollouts of a frozen VLM policy. At inference, bounded adjustments to action likelihoods let the critics overturn weak preferences while preserving decisions with sufficiently large margins.

Sections 3–4 and Tables 1–2: across three frozen policies and two VLN-CE val-unseen benchmarks, success increased by 1.9–4.4 percentage points. For StreamVLN on R2R-CE, SR/SPL rose from 56.82/50.56 to 61.17/53.82. Removing the arbitration bound decreased its SR by 16.4 points against the original policy. These are supervised critics deployed at inference.

### [Introducing Gemini Robotics ER 2](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/gemini-robotics-er-2/)

2026-07-30 · Gemini Robotics ER 2 launch blog, July 30, 2026 · Score 65.50 · [125 GitHub stars](https://github.com/google-gemini/robotics-samples)

Stream robot observations to a VLM while skills execute. The VLM selects tools, tracks progress, and can use video evidence to decide whether to advance or retry.

Steven Hansen and Peng Xu describe physical Spot fetching popcorn through its navigation and manipulator APIs. Their physical-agent chart reports 60.0% success when controlling a real-robot VLA versus 48.6% for ER 1.6. Separate video evaluations report 57.4% progress classification accuracy and 91.3% moment-finding accuracy with 0.96 s mean absolute distance.

### [Harness²: Building Robotic Harnesses with a VLM Harness for Fine-Grained Manipulation](https://arxiv.org/abs/2611.41846v2)

2026-11-30 · arXiv v2 · Score 59.46 · Stars unavailable

A stage takeover test exposed where a learned visuomotor skill was sufficient and where insertion needed explicit metric localization.

The charger probe passed 28/28 episodes with the privileged teacher throughout, 20/28 with the student on grasp, carry, and handover, and 0/28 with the student on alignment and insertion. The built harness averaged 69.0% across eight RoboDojo tasks versus 38.5% for the best November 2 leaderboard entry per task. Physical transfer without real demonstrations scored 9/10 for the charger, 9/10 for the key, and 5/10 for the egg holder.

### [HITCH: Teaching a Vision-Language Model to Operate a Humanoid through a Whole-Body Harness](https://arxiv.org/abs/2611.08039v1)

2026-11-05 · arXiv v1 · Score 55.00 · Stars unavailable

On HITCH’s benchmark subsets, querying depth at VLM-selected pixels mattered most when the task required precise grasps.

Without task-specific trajectories, the base-task-trained model scored 51.1% on six SIMPLE tasks and 42.5% on four HumanoidArena tasks. Removing the 3D query from training and inference reduced those scores to 2.8% and 27.5%, respectively. The evaluations used rewritten instructions and extended simulated time budgets.

### [Systematically Exploring the Capabilities of GPT-6 Astra as Embodied Policies](https://arxiv.org/abs/2609.38537v1)

2026-09-29 · arXiv v1 · Score 48.39 · Stars unavailable

Astra can correct targets and prepare contact while leaving most bimanual motion to a learned policy. Reviewing every proposal still carries an inference cost.

On 50 paired RoboDojo starts across ten stratified tasks, Astra with π0.5 succeeded on 24 starts and Astra Direct on 13. π0.5 supplied 36,576 of 42,750 executed hybrid control steps (85.6%). Hybrid used 624.8 million recorded tokens across those runs, including cached input, versus 1,132.3 million for Direct.

### [Benchmarking Frontier LLMs on Robots](https://pantograph.com/journal/vlm-harness)

2026-09 · Unversioned article · Score 43.39 · Stars unavailable

A shared wall-clock budget makes response latency part of the robot-control comparison because each faster turn can buy another chance to observe and correct.

Across 160 blindly graded Pandroid rollouts at low effort, Astra completed 36% and Fable 5.1 completed 15% under a 20-minute or 96-turn cap. The authors observed faster turns from Astra and report that high effort lowered success for both models in a preliminary single-task test.

### [Claude plays robotics](https://www.anthropic.com/research/claude-plays-robotics)

2026-07-09 · Unversioned article · Score 33.75 · Stars unavailable

A language-model supervisor can improve on a pretrained manipulation policy when that policy struggles, while overrides can reduce success on familiar tasks.

On simulated LIBERO-40, MolmoAct assistance improved on direct end-effector control for every tested model, but standalone MolmoAct beat every supervised configuration. On three novel tasks with 12 seeds each, standalone MolmoAct completed none, while several supervised configurations recorded successes.

### [Tools for Your To Do List with Spot and Gemini Robotics](https://bostondynamics.com/blog/tools-for-your-to-do-list-with-spot-and-gemini-robotics/)

2026-04-14 · Spot team engineering write-up, April 14, 2026, using Gemini Robotics-ER 1.5 · Score 18.39 · Stars unavailable

A small set of tools turns camera observations and robot state into feedback the VLM can use. Camera-selection guidance and meaningful failure messages let the model adapt the next action.

Spot engineers Issac Ross and Nikhil Devraj describe a residential cleanup demo in which Spot took images, identified shoes, and used navigation and manipulation tools. The process diagram shows a conversation manager, tool interface, five tools, and the public Spot SDK APIs. The post describes tool responses such as a gripper already holding an object and reports no aggregate success rate.

### [PLanAR: Planning-Language-Grounded Agentic Reasoning for Robot Manipulation](https://arxiv.org/abs/2602.01662v4)

2026-02-02 · arXiv v4 · Score 5.71 · Stars unavailable

Checking expected symbolic effects after each action lets PLanAR detect a failed grasp and replan from the observed state.

In the Franka fruit-sorting ablation, a human removed the second grasped fruit. PLanAR detected the failed grasp and completed the task after replanning. Both open-loop baselines continued after the fruit was removed. A separate action-checker evaluation used 61 verification instances across seven scenes and five tasks, with three trials per model.

## Simulation

### [Real2Worlds2Real: Scaling Self-Improving Agentic Real2Sim2Real for Robot Manipulation](https://arxiv.org/abs/2611.31098v2)

2026-11-23 · v2 · Score 89.55 · [223 GitHub stars](https://github.com/real2worlds2real/real2worlds2real)

An agent refines real-scene twins with visual and execution feedback, varies them into runnable training worlds, and reuses validated procedures for construction and policy development.

Table 1: Over 30 physical trials per task, world-based refinement achieved 100%, 100%, 93.3%, 70%, and 93.3% for peg, cup, gear, wipe, and cap tasks. The world-construction comparison shares an ACT initialization trained on 60 real demonstrations per task and the same residual-refinement procedure.

### [Video2World: Benchmarking Coding Agents for Interactive World Modeling from Embodied Videos](https://arxiv.org/abs/2610.04432v3)

2026-10-03 · arXiv v3 · Score 80.62 · [230 GitHub stars](https://github.com/AetherLabsAI/Video2World)

A coding agent can reconstruct an executable simulator from video while still failing to reproduce the demonstrated interaction. Task success depends on how the reconstructed scene and submitted robot controls work together.

Across 222 simulation reconstruction instances from 189 clips, Claude Fable 5.1 had a 93.1% Build Rate and 25.5% Task Success, macro-averaged over 39 task families. GPT-6 Astra had lower object-shape error than Fable (0.69 vs. 1.00 cm Chamfer distance) and achieved 10.7% Task Success. The source-assisted reference achieved 58.8% Task Success.

### [Demo2Skill: Equipping Robo-Use Agents with Dexterous Skills through Demonstration and Simulation](https://arxiv.org/abs/2611.39453v1)

2026-11-29 · v1 · Score 78.58 · [27 GitHub stars](https://github.com/OrangeRangeAngeNge/Demo2Skill)

Egocentric demonstrations become parameterized scenes and contact-aware control programs. Object and scene variations generate trajectories for policy training and reusable dexterous skills.

Figure 6: π0.5 fine-tuned on 500 simulated trajectories per task succeeded on 8/11 physical pick-and-place, 5/11 bimanual and 6/11 in-hand trials. Section 4.5 also reports skill coverage increasing from 11/61 to 55/61 randomized simulation cases after refinement.

### [DexAgent: An Agentic Human2Sim2Robot Framework for Dexterous Manipulation with Self-Evolving Tool Library](https://arxiv.org/abs/2609.35318v2)

2026-09-28 · v2 · Score 72.11 · [61 GitHub stars](https://github.com/dexagent1/DexAgent)

From one egocentric video and a task prompt, DexAgent builds an executable scene and verifies object properties and robot trajectories in simulation. It retains newly written reconstruction and motion skills and their verifiers for reuse across tasks.

Tables III–IV: On a bimanual robot with Sharpa hands, open-loop replay succeeded at least once in ten attempts on all 11 tasks versus six for SPIDER. With 500 generated training episodes and ten closed-loop trials per task, fine-tuned π0.5 policies succeeded in 70/110 trials (63.6%) versus SPIDER's 20/110 (18.2%).

### [Real2Gym: Building Gyms from Videos, Bringing Skills to Robots](https://arxiv.org/abs/2609.37089v2)

2026-09-29 · v2 · Score 70.81 · [47 GitHub stars](https://github.com/real2gym/Real2Gym)

Real2Gym turns demonstrations into editable physics tasks, then distills simulation execution feedback into reusable code procedures and recovery strategies for physical execution.

Table 3: With skill reuse, the system achieved 10/10 on each of the four Franka tasks. GPT-6 Astra Medium achieved 10/10 on toasting bread and placing a cup in a microwave and 0/10 on mug hanging and plate shelving. The system without reuse achieved 18/40 total.

### [Agentic RSR: Real-to-Sim-to-Real through Scene Reconstruction and Execution-Grounded Robot Policies](https://arxiv.org/abs/2610.10479v2)

2026-10-07 · v2 · Score 68.46 · [24 GitHub stars](https://github.com/HY-LiYihan/agentic_rsr)

The reconstructed workspace and executable policy share a task interface. Policy development progresses from privileged simulation state to visual observations and randomized execution before deployment.

Tables 2 and 4: Across 18 Franka FR3 and Agilex Piper scenes, the v2 reconstruction configuration passed all visual checks, with mean depth MAE of 0.0808 m and SSIM of 0.7338. The system solved 10/18 tasks in simulation and transferred 8 of those, giving 8/18 hardware success and 80% paired transfer.

### [SimVLA: Zero-Shot Sim-to-Real VLA Learning for Mobile Manipulation](https://arxiv.org/abs/2610.11248v1)

2026-10-08 · v1 · Score 62.72 · [8 GitHub stars](https://github.com/kyounginbaik/SimVLA)

SimVLA trains a pretrained vision-language backbone and action expert on synthetic demonstrations and question-answer pairs derived from simulator state. Post-training adds simulated policy rollouts to expose the model to states it encounters under its own control.

Sections 4.2–4.4 and Figure 5 report 54.4% average subgoal completion on the physical Anubis evaluation, ahead of the π0.5 baseline fine-tuned on 50 real demonstrations per task. The 200-demo baseline led in the in-distribution mock kitchen. Appendix H, Table 17 reports full-task success of 26/60 in the pantry and 9/20 in a real home, versus 3/60 and 0/20 for the 200-demo baseline. The authors used hardware measurements for simulator calibration.

### [Agentic Real2Sim: Physics-based World Modeling with Vision-Language Agents](https://arxiv.org/abs/2607.19190v5)

2026-07-21 · v5 · Score 62.50 · [98 GitHub stars](https://github.com/agentic-real2sim/agentic_real2sim)

An agent orchestrates perception, geometry recovery and physics tools to turn recorded robot interactions into runnable episode twins with aligned camera and robot state.

Section IV: With Gemma 4 31B, 242/500 DROID episodes passed replay, 28 were partial and 230 failed. The 349 evaluable episodes had mean PSNR 14.069 and SSIM 0.650. Four backends tested on a matched 100-episode subset achieved 37–48 passes.

### [TMA: Sim-to-Real Forceful Humanoid Manipulation via Tactile-Driven Motor Adaptation](https://arxiv.org/abs/2611.18976v1)

2026-11-13 · v1 · Score 56.43 · Stars unavailable

A simulation-trained manipulation policy uses recent fingertip force history to adapt to changing contacts during deployment. A frozen locomotion controller handles balance on the humanoid.

Section V-C and Figure 6 report 10 trials per method on each of four commercial round knobs with a Unitree G1 Edu and BrainCo Revo2 hands. TMA opened the door in 27/40 trials, versus 6/40 for the reactive tactile policy and 0/40 for proprioceptive RMA. Opening required more than 15 degrees of hinge rotation with a maintained grasp. The setup used AprilTags for knob pose and tape on knob rims to increase friction.

### [Pretraining Knows What, Simulation Teaches How: Compositional Generalization for Agentic Robotics](https://arxiv.org/abs/2610.35817v3)

2026-10-26 · v3 · Score 53.21 · Stars unavailable

ZAP post-trains a pretrained 27B vision-language model on its own rollouts from 40 simple simulated tasks. A shared perception and end-effector interface lets it reuse that learned motion control on physical tasks without real robot training episodes.

Table 2 and Appendix D report 29/30 successes (96.7%, 95% Wilson interval 83–99%) across 10 physical bimanual YAM tasks, tying GPT-6 Astra in the same harness. MolmoAct2 scored 10/30 and base Qwen scored 5/30. Test-tube handoff, drawing, and chess are qualitative demonstrations. The 55.9% single-arm Franka result in Table 3 is a separate simulated cross-embodiment test.

### [AutoRSR: Automated Real-to-Sim-to-Real Data Generation for Scalable Robot Learning](https://arxiv.org/abs/2610.20336v1)

2026-10-14 · v1 · Score 51.07 · Stars unavailable

Multi-view workspace scans and robot state enable automatic asset extraction and metric registration. A few reference motions are expanded into executable, randomized training trajectories.

Tables I–III: In 15 physical trials per task, π0.5 fine-tuned on 1,000 simulated episodes achieved 73.3% for pouring, 80.0% for duck placement and 86.7% for laptop closing. With 150 teleoperated demonstrations the same tasks scored 73.3%, 86.7% and 86.7%. Combining both sources raised pouring success to 86.7%.

### [Skill2Real: Agentic Skill Learning for Zero-Shot Sim-to-Real Robot Manipulation](https://arxiv.org/abs/2610.02788v2)

2026-10-02 · v2 · Score 48.93 · Stars unavailable

Skill2Real uses privileged simulator feedback to build a library of local manipulation skills, then learns how to compose them into task programs. Both libraries transfer frozen through a shared robot API, with the physical backend providing perception, calibration, and low-level control.

Table 1 and Appendix B.5 report 20 trials per task on four UR5e tasks. With the GPT-6 Astra Proposer and robot API held fixed, the full Sol-trained hierarchy completed 63/80 trials (78.75%), versus 45/80 with local skills alone and 22/80 with no learned skills. The four task rates were 95%, 85%, 85%, and 50%. Deployment used no real task demonstrations, policy fine-tuning, or skill updates.

### [ZeroBot: Learning from Scratch in Minutes with Generative Real2Sim](https://arxiv.org/abs/2609.34010v1)

2026-09-27 · v1 · Score 48.04 · Stars unavailable

Image-to-3D provides object meshes for parallel reinforcement learning, and a geometry-informed action space samples contact states to accelerate training without demonstrations or policy pretraining.

Figures 5–6: ZeroBot reports 87% success and a mean training time of 119 seconds over six physical tasks covering grasping, pushing, articulation and multistage manipulation. The comparison used ten end-to-end repeats per task and method with a fresh generated mesh per repeat.

### [Safe and Scalable Multi-Drone Payload Transport via CBF-based Reinforcement Learning with Zero-Shot Sim-to-Real Transfer](https://arxiv.org/abs/2607.20665v1)

2026-07-22 · v1 · Score 47.34 · [6 GitHub stars](https://github.com/JY-HIM4U/DGPPO_MRTransport)

A planar model retains how drones jointly translate and rotate a cable-suspended payload. Randomizing team size and cable stiffness in simulation lets one shared policy transfer to different team sizes on hardware.

Section VI-B and Figure 3 report that three Crazyflie 2.1 drones reached the target pose in all 10 hardware scenarios. Teams of four, five, and six each tried two scenarios. The six-drone team completed the easy case and missed the target tolerance in the hard case even with fewer obstacles. Section VI-C and Figure 4 show teams of five and three delivering separate payloads without inter-group collisions in the reported demonstration. A central computer supported state estimation and provided local observations for each policy.

### [Video2Sim2Real: Full-Stack Autonomous Dexterous Skill Acquisition from a Single Human Video](https://arxiv.org/abs/2606.08828v1)

2026-06-07 · v1 · Score 47.12 · [26 GitHub stars](https://github.com/video2sim2real/video2sim2real)

A single human video defines a digital twin and object-centric keyframes. Imitation learning corrects for noisy perception, while residual reinforcement learning adapts finger motion to contact.

Tables 1–2: Across seven tasks, simulated refinement achieved 91.4% mean task success versus 52.9% for the strongest tabulated refinement baseline. With ten hardware trials per task and local pose perturbations, the method succeeded in 67/70 trials (95.7%) versus 11/70 (15.7%) for FoundationPose with the same finger residual policy.

### [DEXTERA: From a Single Image to Deployable Dexterous Manipulation via Real-to-Sim-to-Real](https://arxiv.org/abs/2609.21045v2)

2026-09-17 · v2 · Score 46.25 · Stars unavailable

A single RGB image supplies foreground assets and background appearance. Metric alignment and robot calibration let multiple policy families train against the same reconstructed tasks.

Tables IV–V and policy results: 343/390 simulated-success trajectories replayed successfully on hardware across 13 task–embodiment pairs. Across the six task pairs in the ACT, Diffusion Policy and π0.5 co-training comparison, adding real demonstrations raised mean real success from 29.2% to 61.9%.

### [Fetch My Beer: Synthetic-to-real Hierarchical Policy for Smooth Pick-and-place](https://arxiv.org/abs/2609.18119v1)

2026-09-16 · v1 · Score 46.07 · Stars unavailable

Filtering synthetic demonstrations with fluid simulation and generating low-level actions in a compact latent space makes it possible to transfer smooth liquid transport to a physical arm. The high-level model predicts grasp and placement keyframes.

Section V-C and Table II report 30 trials per policy with glass, plastic, and metal cups on a KUKA LBR iiwa 14 R820. The proposed policy trained on 1,200 synthetic episodes reached 73.33% success, compared with 50.00% for RVT-2 plus raw-action Diffusion Policy and 36.67% for pi0.5 fine-tuned on the full synthetic task dataset. On successful trials, maximum tilt was 3.96 degrees versus 5.88 and 10.56 degrees, respectively.

### [Extending the Speed Limit of Quadrupedal Locomotion via Refined Actuator Modeling and Adaptive Command Scheduling](https://arxiv.org/abs/2609.13289v1)

2026-09-09 · v1 · Score 44.82 · Stars unavailable

The simulator models how high-speed voltage coupling and magnetic saturation constrain actuator torque. A two-stage reinforcement learning curriculum expands the speed range, while adaptive command scheduling samples targets near the robot’s current speed.

Sections IV-C and IV-D and Figures 5–6 report 13.2 m/s on a treadmill and an RTK-measured outdoor peak of 11.65 m/s during a 100 m sprint in 11.67 s on concrete with the 36.5 kg BlackPanther2. The indoor setup used safety tethers that gave no assistance at peak speed. Table II’s 12.4 m/s result and component ablations come from MuJoCo evaluation.

### [Video2DoorTraversal: Push Door Traversal via Simulated Door Twins](https://arxiv.org/abs/2608.20251v1)

2026-08-20 · v1 · Score 41.25 · Stars unavailable

A single RGB video provides metric dimensions and handle placement for an articulated door twin. An agent refines skill parameters through simulator rollouts. ArticuACT then learns coordinated base, arm, and gripper control from randomized demonstrations and two depth views.

Table V and Section IV-E: The wheel-legged robot completed 169/175 traversals (96.57%) across five physical doors versus 115/175 (65.71%) for vanilla ACT. A policy trained on one reconstructed door completed 85/105 trials (80.95%) across three structurally similar unseen doors without further training.

### [RL-Augmented MPC for Non-Gaited Legged and Hybrid Locomotion](https://arxiv.org/abs/2603.10878v1)

2026-03-11 · v1 · Score 33.68 · [39 GitHub stars](https://github.com/AndrePatri/AugMPC)

A simulation-trained RL policy chooses when each foot should leave the ground and sends navigation commands to a full rigid-body MPC. Reusing the MPC during training and deployment lets the policy transfer adaptive stepping to hardware without domain randomization.

Section VII-G and Figure 7 report zero-shot flat-ground legged and hybrid locomotion on the 120 kg Centauro. Policies used an open-loop MPC configuration, and the robot estimated position from the MPC state and ran both controllers onboard. The hardware evidence is qualitative. The stepped-pyramid results in Section VII-H are from simulation.

### [Actuator Reality Shaping for Zero-Shot Sim-to-Real Robot Learning](https://arxiv.org/abs/2607.02205v2)

2026-07-02 · v2 · Score 32.50 · Stars unavailable

A feedforward-feedback driver with a disturbance observer makes the physical joint track the second-order response used in simulation. The driver uses coarsely identified motor parameters and the task policy transfers without hardware fine-tuning.

Table 1 reports five trials per experiment. On the YM070 single-axis sinusoid, the method reduced mean angular deviation from 0.049 rad with the factory cascade to 0.0018 rad. On the physical 7-DOF arm's figure-eight task, mean end-effector deviation from the simulated trajectory was 1.3 mm versus 37 mm with the factory cascade and 4.7 mm with tuned PD. Figure 4 shows qualitative slope climbing and forward walking on two other platforms.

### [Efficient Sim-to-Real Transfer of World-Action Models from Synthetic Priors](https://arxiv.org/abs/2606.31101v1)

2026-06-30 · v1 · Score 32.14 · Stars unavailable

A pretrained video diffusion model can learn robot actions jointly with future images from domain-randomized simulation demonstrations and execute some RGB manipulation tasks directly on a physical robot.

Table 1 reports 14/40 successes (35%) on a Franka Research 3 after about 800 synthetic demonstrations per task and zero real demonstrations. Across 10 trials each, banana lift, brick lift, drawer opening, and strawberry placement scored 5, 5, 2, and 2 successes. Diffusion Policy scored 5% and 25% with 10 and 50 real demonstrations per task, respectively. Those baselines differ in architecture and training data, so this experiment cannot isolate the contribution of joint video-action prediction.

### [Real-to-Sim for Highly Cluttered Environments via Physics-Consistent Inter-Object Reasoning](https://arxiv.org/abs/2602.12633v2)

2026-02-13 · v2 · Score 27.37 · [29 GitHub stars](https://github.com/physics-constrained-Real2Sim/physics-constrained-Real2Sim)

A contact graph and differentiable rigid-body simulation jointly refine poses and physical parameters from one RGB-D frame, making densely packed scenes usable for contact planning.

Table III, Franka tabletop scenes with 4–7 objects: GSO and Toy4K reconstruction stability reached 71.6% and 73.3% versus 0% and 15.0% for SAM3D+ICP. Physical decluttering success reached 70% and 80% versus 0% on both sets. Initial geometric error was higher than the baseline.

## RL

### [LightNav-0: Eliciting VLM Spatial Intelligence for Generalist Embodied Navigation](https://arxiv.org/abs/2608.30935v2)

2026-08-31 · v2 · Score 82.14 · [830 GitHub stars](https://github.com/lightorigins/LightNav-0)

A Qwen3-VL-4B policy predicts affordance and object points alongside quantized motion tokens. After supervised training with DAgger data, online GRPO applies a shared trajectory advantage to every action block. Instruction following, object search and tracking each use their own simulator-derived terminal score.

Online RL Post-training and Tables III–V: monocular R2R/RxR SR/SPL were 68.5/62.8 and 73.6/64.5; HM3D v2 ObjectNav was 77.2/41.5. Table X reports R2R 59.5/55.8 without pointing supervision. That ablation isolates pointing supervision; the headline results describe the complete pipeline.

### [Reinforcement Learning for Real-Time Vision-Language-Action Policies](https://arxiv.org/abs/2609.18207v1)

2026-09-16 · 2609.18207v1 · Score 77.53 · [228 GitHub stars](https://github.com/pd-perry/expo-ft)

Generate candidate action chunks with a slower VLA, edit them using the newest observation, and use a critic to choose among the original and edited candidates.

Table I, four physical robot tasks with 30 evaluation trials each and online training capped at 10 minutes: mean success was 29/30 for Real-Time EXPO-FT, 25/30 for EXPO-FT with real-time chunking, and 12.5/30 for SFT.

### [SimpleVLN: Towards Simple and Frontier Vision-Language Navigation](https://arxiv.org/abs/2610.23203v2)

2026-10-16 · 2610.23203v2 · Score 75.60 · [64 GitHub stars](https://github.com/simplevln/SimpleVLN)

The authors train a native VLM with demonstrations and DAgger, then apply RL on synthesized navigation episodes using fixed-budget visual memory and action chunks.

Table 1, Qwen3.5-9B on val-unseen: RL raises success from 69.2% to 76.7% on R2R-CE and from 64.0% to 80.1% on RxR-CE.

### [ReCal-VLA: Sample-Efficient VLA Reinforcement Learning via Replay-Calibrated World-Model Mixing](https://arxiv.org/abs/2611.41252v1)

2026-11-30 · 2611.41252v1 · Score 63.48 · [1 GitHub stars](https://github.com/zhaChang2/ReCal-VLA)

Replay held-out environment actions in a world model. Paired advantages from replay determine the weight of imagined experience in GRPO and how much environment data to collect next.

Table 5, physical cloth folding after 10 rounds: ReCal-VLA reached 84% success with 44 robot training episodes. Fixed Hybrid reached 84% with 80, and robot-only RL reached 86% with 160. There was one run per setting with 50 evaluation episodes.

### [Parameter-Efficient Multi-Task Reinforcement Learning for Vision-Language-Action Models](https://arxiv.org/abs/2611.39685v1)

2026-11-29 · 2611.39685v1 · Score 59.29 · Stars unavailable

Regulate the policy KL step online and initialize a rank-4 adapter along the principal input directions of the pretrained weights, with zero initial residual.

Tables 1–2: PE-RL and Full RL achieved final five-checkpoint mean success of 70.6% and 70.5% on MT50, and 95.8% and 95.3% on LIBERO-90. PE-RL updated 0.40% of the action-expert adaptation scope on MT50 and 0.18% of the full model on LIBERO-90.

### [Embodied-Navigator: Point, Think, Memorize, and Align for Efficient Navigation](https://arxiv.org/abs/2608.17512v2)

2026-08-18 · v2 · Score 56.95 · [15 GitHub stars](https://github.com/ZJU-OmniAI/Embodied-Navigator)

Two-level GRPO combines advantages from local action branches and complete trajectories. Local terms score goal approach, collisions, stopping, reasoning utility and format. Global terms score success, path efficiency and reasoning frequency. Annealed guidance shifts sampling toward autonomous rollouts.

Section 3.3 and Tables 1 and 5: R2R-CE val unseen SR/SPL were 55.7/50.3 after SFT, 59.3/52.1 with trajectory advantages alone, 63.4/56.0 with two levels and no annealed guidance, and 66.2/58.8 for the full method. The full method reached 65.7/56.9 on RxR-CE. The policy selects among four RGB views and uses depth downstream to execute pixel waypoints.

### [RM-VLM: From Natural-Language Task Descriptions to Vision-Grounded Reward Machines](https://arxiv.org/abs/2611.08308v1)

2026-11-05 · v1 · Score 55.00 · Stars unavailable

Gemma-4-31B generates a reward machine from language and labels atomic events in image sequences. Tracking a belief over machine states lets RL use those noisy event labels to reward order-sensitive behavior. Online PPO uses a distilled proposition classifier.

Sections 3–4 and Table 2: offline IQL on the 8×8 GeoGrid achieved 1.00 sequence success, 0.98 logic success and 0.95 safety success over five seeds; direct VLM sparse rewards yielded 0.14, 0.00 and 0.15. The loop score of 1.00 is normalized cycle count. Figure 2 reports that online PPO matches the corresponding oracle-label shaping baselines on GeoGrid. Navigation evidence comes from a toy grid; MiniWorld-Pickup additionally tests 3D object collection.

### [Dissecting Advantage-Guided Post-Training for Vision-Language-Action Policies](https://arxiv.org/abs/2609.28161v1)

2026-09-23 · 2609.28161v1 · Score 47.32 · Stars unavailable

Estimate chunk-level n-step TD advantages with IQL, normalize them within source-specific state-value bins, and continuously weight policy training samples by the calibrated advantages.

Table II, four physical bimanual tasks with 20 evaluation trials per task and condition: mean success was 74% with continuous weighting, 50% with hard filtering, 45% with DAgger, and 11% at SFT initialization.

### [GroundingVLN: Reasoning and Acting with Grounding for Vision-Language Navigation](https://arxiv.org/abs/2609.18581v3)

2026-09-16 · v3 · Score 46.07 · [0 GitHub stars](https://github.com/Teacher-Tom/GroundingVLN)

GEAR uses anchor-conditioned GRPO. It projects a predicted image point into 3D and scores traversability, alignment with the reference route, progress and endpoint error. Further terms score action, subtask and visual grounding consistency.

Section 3.5 and Tables 1–3: R2R-CE val unseen SR/SPL were 69.9/64.1 with GEAR, 57.2/49.5 without it, and 66.2/60.7 with a 2D pixel-distance reward. Full-model RxR-CE SR/SPL were 75.1/62.0; training on R2R alone gave 59.9/48.2 on RxR-CE.

### [Foresight: Iterative Reasoning About Clues that Matter for Navigation](https://arxiv.org/abs/2606.12550v1)

2026-06-10 · v1 · Score 39.84 · [6 GitHub stars](https://github.com/ut-amrl/foresight_public)

A shared VLM alternates between proposing image-space motion plans and critiquing their fit to the instruction and scene. A separate reward head trained on human plan preferences combines with geometric expert alignment to score the final plan for GRPO. Critiques receive indirect supervision through the effect they have on refinement.

Sections 4.3 and 5, Figure 4 and Table 1: on 984 held-out samples, RL reduced final Hausdorff planning error by 26% versus SFT. On Spot across six environments, the full model succeeded in 20/24 trials versus 15/24 for SFT with refinement and 11/24 for adapted Alpamayo. The offline reward ablation favored combining human preferences with geometric alignment.

### [TEMPO: Semantic-Action Decoupled RL Post-Training for Vision-Language-Action Models](https://arxiv.org/abs/2608.07314v2)

2026-08-07 · 2608.07314v2 · Score 38.93 · Stars unavailable

Freeze the visual-language backbone and run separate TD3 loops, updating the action expert more often than the semantic projection.

Table I, CALVIN ABC→D over three seeds: five-in-a-row success was 81.70% for TEMPO and 78.70% for single-loop FLOWER-RL. Mean chain lengths were 4.58 and 4.52.

### [Joint On-and-Off Policy Learning for Vision-and-Language Navigation](https://arxiv.org/abs/2607.13461v1)

2026-07-15 · v1 · Score 34.82 · Stars unavailable

JOP-VLN couples GRPO on sampled action chunks with imitation of oracle corrections from DAgger. Action-chunk feedback scores output format, exact oracle match, pose-change alignment and translation error. The imitation weight decays during training, and the sampling schedule prioritizes corrections.

Sections III–IV and Tables I–II: R2R-CE val unseen SR/SPL were 69.9/64.9 with the full schedule, 67.5/62.8 with the GRPO-only final stage, and 68.1/60.7 with the imitation-only final stage. RxR-CE reached 68.0/59.3. The GRPO reward evaluates action chunks, while the final benchmark evaluates whole navigation episodes.

### [Learning from Hindsight for VLA Reinforcement Learning](https://arxiv.org/abs/2607.09042v2)

2026-07-10 · 2607.09042v2 · Score 33.93 · Stars unavailable

Learning from Hindsight uses a VLM to describe what a failed rollout accomplished, rescores the entire low-reward group under that shared instruction, and adds a hindsight objective to the original GRPO update.

Figure 3a: across four LIBERO-PRO suites, normalized gain matched the GRPO plateau after 6 versus about 30 training steps. Figure 5 and Appendix B.2: on one held-out Franka FR3 task with one training seed per method, evaluation success was 56% versus 22% after 160 training rollouts.

### [Z-1: Efficient Reinforcement Learning for Vision-Language-Action Models](https://arxiv.org/abs/2606.31846v1)

2026-06-30 · 2606.31846v1 · Score 32.14 · Stars unavailable

Z-1 clones simulator states during the approach so GRPO can compare alternative manipulation actions from a common starting point, with progressive branching retaining more trainable approach actions.

Section 4.2 and Appendix B, Table 1: mean success across 24 simulated RoboCasa tasks rose from 67.4% with scene-specific SFT to 80.6% with the final task-wise pipeline. Figure 2 isolates prefix variants on TurnOnSinkFaucet.

### [TORL-VLA: Tactile Guided Online Reinforcement Learning for Contact-Rich Manipulation](https://arxiv.org/abs/2606.09337v3)

2026-06-08 · 2606.09337v3 · Score 28.21 · Stars unavailable

TORL-VLA routes short contact-critical windows to stage-specific online actors that refine wrench-aware action references. A separate critic cuts bootstrapping and applies a cost at human takeover boundaries.

Table 1 and Appendix A.1: the cup–latch–egg sequence succeeded in 28/30 autonomous trials, versus 21/30 for the frozen wrench-aware reference and 23/30 for RLT. Table 2 isolates the censored critic on individual subtasks.

### [Trajectory-Diversity-Driven Robust Vision-and-Language Navigation](https://arxiv.org/abs/2603.15370v1)

2026-03-16 · v1 · Score 23.59 · [5 GitHub stars](https://github.com/cocoastar/NavGRPO)

NavGRPO compares complete VLN trajectories starting from the same instruction. Geodesic goal distance and excess path length score the trajectory, stepwise progress weights the advantage, and hard-case replay revisits difficult instructions. Group-relative advantages replace a separate value network.

Sections 3–4 and Tables 1–2: graph-based R2R val unseen SPL rose from 69.97 to 72.65 against ScaleVLN. Forcing the least probable action for the first three steps yielded 62.66 versus 47.77 SPL. In REVERIE val unseen, SPL rose from 41.84 to 43.55.

### [Reinforcing VLAs in Task-Agnostic World Models](https://arxiv.org/abs/2605.12334v2)

2026-05-12 · 2605.12334v2 · Score 23.39 · Stars unavailable

RAW-Dream uses a frozen action-conditioned world model trained on task-agnostic play and Qwen3-VL rewards to improve a few-shot policy in imagination. It reruns apparent successes with fresh diffusion noise and suppresses their GRPO contribution when the verdict flips.

Section 4.5 and Table 4: over 30 physical AgileX Piper trials per method per task, mean success across four tasks rose from 50.0% with three demonstrations per task to 71.7% after imagined RL. Appendix A.2 details the rollout filter.

### [Learning While Deploying: Fleet-Scale Reinforcement Learning for Generalist Robot Policies](https://arxiv.org/abs/2605.00416v4)

2026-05-01 · 2605.00416v4 · Score 21.43 · Stars unavailable

Learning While Deploying learns a distributional value function with an entropy-adaptive quantile target and uses Q-learning via adjoint matching to update a shared flow policy from offline data and asynchronous fleet replay.

Section V and Table I: across eight tasks on 16 Agibot G1 robots, the online policy scored 0.95 on average. On four long-horizon tasks its mean substep score was 0.91, versus 0.68 for SFT and 0.77 for RECAP. Appendix Table V gives the value-learning ablation.

### [Let's Reward Step-by-Step: Step-Aware Contrastive Alignment for Vision-Language Navigation in Continuous Environments](https://arxiv.org/abs/2603.09740v1)

2026-03-10 · v1 · Score 20.17 · [3 GitHub stars](https://github.com/lhy-zju/SACA)

SACA combines CLIP landmark similarity, GroundingDINO detections and SAM3 masks to audit navigation steps. It resamples suffixes from estimated divergence points in mixed-outcome groups and uses the visual process score to rank informative failures when all rollouts fail.

Sections 3–4 and Table 2: the SFT, binary-reward RFT and full SACA variants reached R2R-CE val unseen SR/SPL of 52.8/47.2, 54.1/48.8 and 60.3/55.1. The corresponding RxR-CE values were 48.6/42.5, 49.9/43.0 and 60.3/49.8. The component ablation also tests process scoring and all-failure rescue before adding repair resampling.

### [Generalizable Dense Reward for Long-Horizon Robotic Tasks](https://arxiv.org/abs/2604.00055v2)

2026-03-31 · v2 · Score 15.89 · Stars unavailable

VLLR decomposes the task from language and a scene graph. Nova Pro estimates progress from adjacent observations and the subgoal sequence. Filtered increments initialize the PPO value function for 200,000 steps; later training uses sparse task success and policy self-certainty without further VLM queries.

Sections III–IV and Tables I–III: on held-out CHORES houses, ObjectNav success/SEL were 87.6/77.7 versus sparse-reward FLaRe at 85.0/67.6. Out-of-distribution affordance navigation reached 90.1/78.2 versus 79.7/70.6. RoomVisit success rose from 60.87 to 68.3 while SEL fell from 65.7 to 64.8. SEL weights success by episode length.

### [Simple Recipe Works: Vision-Language-Action Models are Natural Continual Learners with Reinforcement Learning](https://arxiv.org/abs/2603.11653v3)

2026-03-12 · 2603.11653v3 · Score 12.50 · Stars unavailable

Sequential on-policy GRPO with LoRA adapts an initialized VLA to one manipulation task at a time without replaying earlier tasks.

Table 1 reports final mean success across five simulated LIBERO-Spatial training tasks of 81.2% for sequential fine-tuning, 80.2% for expert replay, and 85.8% for the multitask oracle. Sequential fine-tuning had 0.3 percentage points of mean forgetting across earlier tasks.

### [Beyond Imitation: Reinforcement Learning-Based Sim-Real Co-Training for VLA Models](https://arxiv.org/abs/2602.12628v5)

2026-02-13 · 2602.12628v5 · Score 7.68 · Stars unavailable

RL-Co initializes on mixed simulated and real demonstrations, then combines RL on simulated rollouts with a supervised loss on real demonstrations.

Table 1 and Appendix D.1 report macro-average success on four physical Franka tabletop tasks. Compared with SFT co-training, RL-Co raised OpenVLA from 40.0% to 64.0% and π0.5 from 45.9% to 66.1%, using two evaluation sessions per trained checkpoint.

### [RL-VLA³: A Flexible and Asynchronous Reinforcement Learning Framework for VLA Training](https://arxiv.org/abs/2602.05765v3)

2026-02-05 · 2602.05765v3 · Score 6.25 · Stars unavailable

RL-VLA³ uses dynamic inference batching and environment sharding to overlap simulator stepping, action inference, and policy updates.

Section 4.3, Table 1(a) reports throughput of 162.75 with the synchronous baseline, 229.68 with asynchronous rollouts, and 383.40 with asynchronous rollouts and training for LIBERO with π0.5 in hybrid placement on eight GPUs.

### [SA-VLA: Spatially-Aware Flow-Matching for Vision-Language-Action Reinforcement Learning](https://arxiv.org/abs/2602.00743v1)

2026-01-31 · 2602.00743v1 · Score 5.36 · Stars unavailable

SA-VLA combines multi-view spatial tokens, reach–place–leave progress rewards, and spatially conditioned, annealed exploration noise for PPO fine-tuning.

Section 4.6, Table 2 reports 83.75% success on the simulated few-shot LIBERO-PLUS spatial-perturbation subset with the full method, 83.00% without SCAN, and 77.50% after also removing dense rewards.

### [SOP: A Scalable Online Post-Training System for Vision-Language-Action Models](https://arxiv.org/abs/2601.03044v1)

2026-01-06 · 2601.03044v1 · Score 0.89 · Stars unavailable

SOP streams physical robot rollouts and human interventions to a central learner that mixes new experience with offline data and refreshes a shared RECAP policy between episodes.

Section V-C and Figure 4 report success with RECAP alone and SOP + RECAP, respectively: 76% and 85% for grocery restocking, 86% and 92% for laundry folding, and 90% and 96% for box assembly. Each task or grocery variant had 50 trials.
