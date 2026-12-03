# Robotics harness engineering blogs

Reviewed December 3, 2026. The two strongest direct matches document how a VLM uses physical robot observations to select or revise actions. Dates come from the publisher's visible date or structured article metadata.

## Introducing Gemini Robotics ER 2

Steven Hansen and Peng Xu, Google DeepMind, July 30, 2026. Read the launch article and inspected its physical agent, progress classification, moment finding, spatial reasoning, and safety charts. The physical agent chart distinguishes real VLA (48.6% to 60.0%), simulated VLA (37.4% to 42.9%), and a human teleoperator executing actions (63.6% to 74.0%). The fetch demo shows Spot driven through existing APIs. The Spot demo and the real-VLA benchmark are separate pieces of evidence. [Google launch blog](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/gemini-robotics-er-2/)

The blog links to the Live API sample code. GitHub's repository API returned 125 stars on December 3, 2026. The count covers the whole examples repository. [Live API examples](https://github.com/google-gemini/robotics-samples/tree/main/live-api) · [GitHub API record](https://api.github.com/repos/google-gemini/robotics-samples)

## Tools for Your To Do List with Spot and Gemini Robotics

Issac Ross and Nikhil Devraj, Spot team contributors. The publisher's structured data gives April 14, 2026. The post traces the demo to a 2025 hackathon. Read the full write-up and inspected the process-flow diagram. Its five tools are FindThingsInImage, PickUp, GoTo, TakePicture, and PutDown. The team found that camera prompts worked better when they described the physical placement and limitations of the cameras. The engineering write-up describes the SDK but gives no dedicated repository for the demo. [Boston Dynamics article](https://bostondynamics.com/blog/tools-for-your-to-do-list-with-spot-and-gemini-robotics/) · [Tool interface diagram](https://bostondynamics.com/wp-content/uploads/2026/03/gemini-robotics-process-flow-1024x571.png)

## Related primary evidence

NVIDIA's November 9 CoRL blog, by Sasa Docca, introduces GR00T 2 and mentions agent-led sequencing and recovery. The associated NVIDIA Research project page contains the detailed hardware evidence. On YAM, the agent observed images and robot state, invoked a recovery skill when a part dropped or progress stalled, and returned control to the manipulation policy. The reported assembly results were 98/100, 97/100, and 97/100 for the plane, tractor, and car. The research page is the better source for this experiment and is a project write-up. [NVIDIA CoRL blog](https://blogs.nvidia.com/blog/robotics-simulation-advancements-corl/) · [NVIDIA Research project write-up](https://research.nvidia.com/labs/gear/gr00t-2/)

Google DeepMind's April 14 ER 1.6 post, by Laura Graesser and Peng Xu, is useful for the feedback component. Its multiview pen-placement example shows a completion check, while the facility inspection example concerns instrument reading. The Spot team article provides the more direct account of how observations changed the next physical action. [Google DeepMind ER 1.6 blog](https://deepmind.google/blog/gemini-robotics-er-1-6/)
