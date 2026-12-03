# Awesome Agentic Robotics

[Explore the interactive catalogue](https://visionascend.github.io/Awesome-Agentic-Robotics/) · [Harness](#harness) · [Simulation](#simulation) · [RL](#rl)

A reading guide to how robots use vision-language models to act, how simulation transfers to hardware, and where reinforcement learning improves embodied policies.

## Reading the rankings

Scope: first public release from 1 January through 3 December 2026. Each section ranks entries by a fixed score: up to 60 points for publication date (linear across the window) and up to 40 for verified project GitHub stars (logarithmic, capped at 1,000). Missing star counts contribute zero points. Stars measure repository attention and can favor established software. See the linked primary sources for experimental conditions.

## Harness

### [Introducing Gemini Robotics ER 2](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/gemini-robotics-er-2/)

2026-07-30 · Gemini Robotics ER 2 launch blog, July 30, 2026 · Score 65.50 · [125 GitHub stars](https://github.com/google-gemini/robotics-samples)

Stream robot observations to a VLM while skills execute. The VLM selects tools, tracks progress, and can use video evidence to decide whether to advance or retry.

Steven Hansen and Peng Xu describe physical Spot fetching popcorn through its navigation and manipulator APIs. Their physical-agent chart reports 60.0% success when controlling a real-robot VLA versus 48.6% for ER 1.6. Separate video evaluations report 57.4% progress classification accuracy and 91.3% moment-finding accuracy with 0.96 s mean absolute distance.

### [Tools for Your To Do List with Spot and Gemini Robotics](https://bostondynamics.com/blog/tools-for-your-to-do-list-with-spot-and-gemini-robotics/)

2026-04-14 · Spot team engineering write-up, April 14, 2026, using Gemini Robotics-ER 1.5 · Score 18.39 · Stars unavailable

A small set of tools turns camera observations and robot state into feedback the VLM can use. Camera-selection guidance and meaningful failure messages let the model adapt the next action.

Spot engineers Issac Ross and Nikhil Devraj describe a residential cleanup demo in which Spot took images, identified shoes, and used navigation and manipulation tools. The process diagram shows a conversation manager, tool interface, five tools, and the public Spot SDK APIs. The post describes tool responses such as a gripper already holding an object and reports no aggregate success rate.

## Simulation

### [Real2Worlds2Real: Scaling Self-Improving Agentic Real2Sim2Real for Robot Manipulation](https://arxiv.org/abs/2611.31098v2)

2026-11-23 · v2 · Score 89.55 · [223 GitHub stars](https://github.com/real2worlds2real/real2worlds2real)

An agent refines real-scene twins with visual and execution feedback, varies them into runnable training worlds, and reuses validated procedures for construction and policy development.

Table 1: Over 30 physical trials per task, world-based refinement achieved 100%, 100%, 93.3%, 70%, and 93.3% for peg, cup, gear, wipe, and cap tasks. The world-construction comparison shares an ACT initialization trained on 60 real demonstrations per task and the same residual-refinement procedure.

### [Demo2Skill: Equipping Robo-Use Agents with Dexterous Skills through Demonstration and Simulation](https://arxiv.org/abs/2611.39453v1)

2026-11-29 · v1 · Score 78.58 · [27 GitHub stars](https://github.com/OrangeRangeAngeNge/Demo2Skill)

Egocentric demonstrations become parameterized scenes and contact-aware control programs. Object and scene variations generate trajectories for policy training and reusable dexterous skills.

Figure 6: π0.5 fine-tuned on 500 simulated trajectories per task succeeded on 8/11 physical pick-and-place, 5/11 bimanual and 6/11 in-hand trials. Section 4.5 also reports skill coverage increasing from 11/61 to 55/61 randomized simulation cases after refinement.

### [Real2Gym: Building Gyms from Videos, Bringing Skills to Robots](https://arxiv.org/abs/2609.37089v2)

2026-09-29 · v2 · Score 70.81 · [47 GitHub stars](https://github.com/real2gym/Real2Gym)

Real2Gym turns demonstrations into editable physics tasks, then distills simulation execution feedback into reusable code procedures and recovery strategies for physical execution.

Table 3: With skill reuse, the system achieved 10/10 on each of four Franka tasks. GPT-6 Astra Medium achieved 10/10 on toasting bread and placing a cup in a microwave and 0/10 on mug hanging and plate shelving. The system without reuse achieved 18/40 total.

### [Agentic RSR: Real-to-Sim-to-Real through Scene Reconstruction and Execution-Grounded Robot Policies](https://arxiv.org/abs/2610.10479v2)

2026-10-07 · v2 · Score 68.46 · [24 GitHub stars](https://github.com/HY-LiYihan/agentic_rsr)

The reconstructed workspace and executable policy share a task interface. Policy development progresses from privileged simulation state to visual observations and randomized execution before deployment.

Tables 2 and 4: Across 18 Franka FR3 and Agilex Piper scenes, the v2 reconstruction configuration passed all visual checks, with mean depth MAE of 0.0808 m and SSIM of 0.7338. The system solved 10/18 tasks in simulation and transferred 8 of those, giving 8/18 hardware success and 80% paired transfer.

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

### [ZeroBot: Learning from Scratch in Minutes with Generative Real2Sim](https://arxiv.org/abs/2609.34010v1)

2026-09-27 · v1 · Score 48.04 · Stars unavailable

Image-to-3D provides object meshes for parallel reinforcement learning, and a geometry-informed action space samples contact states to accelerate training without demonstrations or policy pretraining.

Figures 5–6: ZeroBot reports 87% success and 119 seconds mean training time over six physical tasks covering grasping, pushing, articulation and multistage manipulation. The comparison used ten end-to-end repeats per task and method with a fresh generated mesh per repeat.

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
