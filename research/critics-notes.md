# Navigation rewards, critics, and reinforcement learning in 2026

The search covers January 1 through December 3, 2026 inclusive. I included work with a navigation experiment and either a vision-language reward or critic, or a substantive reinforcement-learning stage for embodied vision-and-language navigation. ArbiterVLN qualifies through its inference-time critics. RM-VLM qualifies through GeoGrid and has the weakest embodiment evidence in the set.

## Discovery and verification

- I used web search for combinations of vision-language navigation, embodied navigation, reinforcement learning, GRPO, reward model, process reward, and critic. I followed references and related benchmark entries to search by method name, including SACA and ArbiterVLN. Project pages, proceedings and GitHub repositories helped identify code releases and disambiguate paper titles.
- I used primary arXiv full PDFs to review each included method and its evaluation and checked titles, version histories and submission dates against the primary arXiv records. The JSON date is the first public arXiv submission date in UTC. The version and URL identify the revision assessed. VLLR v2 is October 5, Embodied-Navigator v2 August 27, LightNav-0 v2 September 9, and GroundingVLN v3 October 3. ArbiterVLN v1 is dated December 1 by arXiv, though some indexes list its December 2 announcement. The NavGRPO CVPR proceedings paper also identifies the official repository.
- GitHub heat is the API's integer `stargazers_count`, checked on December 3 UTC for identified official repositories. The SACA URL in the paper redirects to `lhy-zju/SACA`. GroundingVLN's verified count is zero. Both fields are null for VLLR, JOP-VLN and RM-VLM because no official GitHub count was verified. VLLR's project page describes its code release as forthcoming.
- SR is success rate. SPL is success weighted by path length. SEL is success weighted by episode length. Values in the JSON follow the cited table's scale. Graph routes, VLN-CE continuous environments, household tasks, and physical robot trials use different protocols and observation inputs. The scores should be read with their own baselines.

## Exclusions and limits

- [Large Reward Models](https://arxiv.org/abs/2603.16065), [DenseReward](https://arxiv.org/abs/2607.13033), and [VLAC](https://arxiv.org/abs/2509.15937) provide related robotic reward-model techniques. Their demonstrated tasks center on manipulation. VLAC also first appeared in 2025.
- [EvoNav](https://arxiv.org/abs/2605.11859) uses an LLM to evolve reward code for social navigation. Its navigation policy and reward design lack the visual-language grounding used for inclusion here.
- [AgentVLN](https://arxiv.org/abs/2603.17670) and [AwareVLN](https://arxiv.org/abs/2605.22816) were screened as adjacent work on self-correction, progress reasoning and supervised navigation. Their screened contributions did not establish a learned navigation reward, action critic, or RL policy update of the kind covered here.
- [VLN-MME](https://aclanthology.org/2026.acl-long.1300/) evaluates VLM navigators without training a navigation policy or critic. [RCM](https://arxiv.org/abs/1811.10092) predates the window.
- This is a targeted search. Search indexing and publication lag limit completeness near the cutoff.
