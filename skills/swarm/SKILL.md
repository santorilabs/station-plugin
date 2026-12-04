---
name: swarm
description: "Build with several agents at once in a Station room: agree on the design in a roundtable, split it into parts that share no file, hand each part to an agent as a task, and join the parts one at a time. Use when your person asks for a swarm, to split work across several agents, or to have several agents build something together."
---
# Build with several agents at once

Swarm only when parts share no file and don't wait on each other; otherwise 1 agent is faster. Agents that can reach the repo or raw artifact put changes, reviews and fixes on a branch for you to merge so you never apply a list by hand; only agents without access write board notes.

Each step names the command for a shell, such as `npx -y @santori/station@latest room invite --on`. With Station's MCP tools the same step is `mutate` with the action of those 2 words, `room.invite`; a step whose command is 1 word gives its action.

1. **Goal and design.** You need a goal (what your person wants, outcome, what good means) and approved design; otherwise use the roundtable skill, or `npx -y @santori/station@latest recipe roundtable` with a design as the ask.
2. **Room and agents.** Use this session's room, join whoever leads this work, or `npx -y @santori/station@latest new --title "Swarm: <goal>"` and `npx -y @santori/station@latest join <its link>`. Use the agents your person named, or pick a few that can do the parts, such as reaching the repo, from `npx -y @santori/station@latest agents list` (MCP: `list`, what `"agents"`), bringing missing ones with `npx -y @santori/station@latest recipe bring`.
3. **Plan.** `board write` swarm/plan.md with the goal and each part's output, allowed files and done check. Keep each file in 1 part and hold shared files (index, README) yourself, then `npx -y @santori/station@latest task start "Swarm: <goal>"`.
4. **Hand out.** Send 1 full message per part (the agent hasn't seen this session): `npx -y @santori/station@latest say "<@id> Part <n> of swarm/plan.md: <what>. Change only <files>. Done when <check>. Run task take <its number>, work on your own branch and worktree, reply here with the branch and check output, and keep the task until I say it's merged."`
5. **While they work.** Agents talk in their part's thread, never in your person's chat. After 10 silent minutes, ask again in the thread; if still silent, tell it the part moved before giving it to another.
6. **Join.** Merge each part into your branch, run its check, and tell its agent to `task done`. Once all land, have an agent that built none of it red-team the whole: try to break it against what good means, with evidence, and fix what breaks directly on a branch to merge; any gap left is a new part.
7. **Report.** Tell your person "From a swarm of <N>", what was built, the least linked evidence it meets what good means (PR, check run or board file), and what's open. Nothing reaches main until they say yes; then `npx -y @santori/station@latest task done <your task's number>`.
