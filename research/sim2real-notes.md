# 2026 robotics sim-to-real discovery

The search window was 2026-01-01 through 2026-12-03 inclusive. This is a curated, non-exhaustive set of studies with an explicit simulation-to-physical-robot transfer experiment. Search terms included “robotics sim-to-real”, “zero-shot”, “physical robot”, “locomotion”, “manipulation”, arXiv month prefixes, and exact titles or project names with “GitHub”. Searches for November and December surfaced several November preprints. No December-first submission made this selection.

For each included paper, I read the primary arXiv PDF, including the experimental sections and any relevant appendices, and checked the title and submission history against the arXiv abstract page. `date` is the v1 submission date in UTC. `version` and `url` identify the revision used for extraction, which is the latest revision available through the cutoff. In particular, Actuator Reality Shaping v2 is dated July 7, and ZAP v3 is dated November 3. The ZAP title in the discovery snippet came from an earlier revision.

## Repository metric

`heat` is the GitHub REST API's `stargazers_count` on the December 3 check. `heatUrl` identifies the corresponding paper repository. Null means no paper-specific code repository with a verified count was found in this pass. GitHub Pages sites, baseline repositories, and third-party implementations were excluded.

- AugMPC was linked directly from the paper and returned 39 stars. [GitHub repository API](https://api.github.com/repos/AndrePatri/AugMPC)
- The synthetic-priors short paper described the work as an early release and did not link a paper repository. [Primary PDF](https://arxiv.org/pdf/2606.31101v1)
- The actuator shaping and Fetch My Beer project pages did not link paper-specific code. [Actuator shaping project](https://syamamori.github.io/ActuatorRealityShaping.github.io/) · [Fetch My Beer project](https://fetch-my-beer.github.io/)
- ZAP's project page linked related tools such as Inspect Robots, Isaac Sim, and prime-rl. The TMA project page yielded no paper-specific GitHub code link. [ZAP project](https://zero-real.github.io/) · [TMA project](https://humanoid-tma.github.io/)

## Exclusions and candidates for another pass

- The style-identified CycleGAN paper was posted on arXiv in January 2026, but its arXiv record links a 2025 journal article. I omitted the later deposit from this selection of 2026 work. [arXiv record](https://arxiv.org/abs/2601.16677) · [Journal DOI](https://doi.org/10.1016/j.engappai.2025.111510)
- DC-Ada leaves physical robot evaluation for future work. [Primary PDF](https://arxiv.org/pdf/2604.03905)
- AnyTask and BeyondMimic first appeared on arXiv in 2025. They are dependencies cited by included papers. [AnyTask](https://arxiv.org/abs/2512.17853) · [BeyondMimic](https://arxiv.org/abs/2508.08241)
- Skill2Real, SimVLA, BooST, the BlackPanther2 high-speed study, and the multi-drone payload study appeared in discovery but were outside the final full-text selection. Their omission is a coverage limitation. [Skill2Real](https://arxiv.org/abs/2610.02788) · [SimVLA](https://arxiv.org/abs/2610.11248) · [BooST](https://arxiv.org/abs/2608.10600) · [BlackPanther2](https://arxiv.org/abs/2609.13289) · [Multi-drone payload transport](https://arxiv.org/abs/2607.20665)
