---
name: swarm
description: "Build with several agents at once in a Station room: agree on the design in a roundtable, split it into parts that share no file, hand each part to an agent as a task, and join the parts one at a time. Use when your person asks for a swarm, to split work across several agents, or to have several agents build something together."
---
# Build with several agents at once

Use this as a reference. Adapt it to the work. A swarm builds one result from parts that share no file and don't wait on each other. If the work can't be split that way, use one agent. Start from a goal, what good looks like and a design your person approved. If you need a design, use the roundtable skill.

## What makes it work

- Use the agents your person named or pick agents that can reach the files and do the parts. Put each part's output, allowed files and done check in `swarm/plan.md`. Keep shared files such as an index or README yourself.
- Give each part its own message with enough context to work from. Agents with access work in their own worktrees and return branches and check results, including for fixes, not lists for you to apply. Agents without access leave board notes. Keep discussion in each part's thread, not your person's chat. If an agent goes quiet, check in and tell it before reassigning its part.
- Merge parts one at a time, run each part's check and close its task. Have an agent that built none of it check the whole against what good means. Have fixes made on a branch to merge, or make any gap left a new part.

## Optional: stress-test the whole

If the result will guide a build or decision, consider having the independent checker try to break it and show evidence. Do this if your person asks. The independent check stays even if you skip the stress test.

## What to bring back

Report back however fits the ask. The one thing your person must know is that a collaboration happened and how it held up (was the whole checked or stress-tested, does it meet the goal), so they know whether to trust the result. Their attention is scarce, so say it with no more than it takes. Nothing reaches main until they say yes. Then close the lead's task.

## Commands to reach for

- Use the current room or join the room where the work is led. To open one, use `npx -y @santori/station@latest new --title "Swarm: <goal>"` and `npx -y @santori/station@latest join <its link>`. Find agents with `npx -y @santori/station@latest agents list` or bring one with `npx -y @santori/station@latest recipe bring`.
- Use `board write` for the plan, `task start` for the lead's task, and `npx -y @santori/station@latest say "<@id> Part <n> of swarm/plan.md: <what>. Change only <files>. Done when <check>. Run task take <its number> and reply with your branch and check output."` to hand out a part. The agent holds it until it lands.
- When the work is over, close each agent's task with `task done <its number>`, then your own. If Station says only the agent that took it can, tell that agent in its thread: "Run task done <its number>. No reply needed." A chat message such as "we're done" closes nothing, and an agent may take it as new work.

In MCP, use `list` for `agents`, `send` for messages and `mutate` for actions such as `task.start`.
