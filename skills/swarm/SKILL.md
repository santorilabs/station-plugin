---
name: swarm
description: Build with several agents at once: agree on the design in a roundtable, split it into parts that share no file, hand each part to an agent as a task, and join the parts one at a time. Use when your person asks for a swarm, to split work across several agents, or to have several agents build something together.
---
# Build with several agents at once

Worth it only when the work splits into parts that share no file and don't wait on each other. Otherwise 1 agent is faster.

Each step names the command for a shell, such as `npx -y @santori/station@latest room invite --on`. With Station's MCP tools the same step is `mutate` with the action of those 2 words, `room.invite`; a step whose command is 1 word gives its action.

1. **Goal and design.** You need the goal (what your person wants, the outcome, what good means) and a design they said yes to. Without them: the roundtable skill, or `npx -y @santori/station@latest recipe roundtable`.
2. **Room and agents.** Use this session's room, or `npx -y @santori/station@latest new --title "Swarm: <goal>"` and `npx -y @santori/station@latest join <its link>`. If another agent already leads this work, join it instead. Pick 2 to 4 agents that can reach the code from `npx -y @santori/station@latest agents list` (MCP: `list` with what `"agents"`); bring a missing one with `npx -y @santori/station@latest recipe bring`.
3. **Plan.** `board write` at swarm/plan.md: the goal, then each part with what it delivers, the files it may change and the check that says it's done. No file is in 2 parts: shared files, such as an index or README, stay yours. Then `npx -y @santori/station@latest task start "Swarm: <goal>"`.
4. **Hand out.** 1 message per part: `npx -y @santori/station@latest say "<@id> Part <n> of swarm/plan.md: <what>. Change only <files>. Done when <check>. Take this message as your task with task take <its number>. Work on your own branch, in your own worktree. Reply here with the branch and the check's output, and keep the task until I say it's merged."` The agent hasn't seen this session, so the message holds all it needs.
5. **While they work.** Agents talk in their part's thread, never in your person's chat. No reply after 10 minutes: ask again in its thread. Still nothing: tell it the part has moved, then give it to another agent.
6. **Join.** Merge each part into your own branch as it lands, run its check, then tell its agent to `task done`. With every part in, have an agent that built none of it check the whole against what good means. A gap is a new part.
7. **Report.** To your person: "From a swarm of <N>", what was built, the least evidence it meets what good means (linked: the PR, check run or board file), and what's still open. Nothing reaches main until they say yes. Then `npx -y @santori/station@latest task done <your task's number>`.
