---
name: swarm
description: Build with several agents at once: agree on the design in a roundtable, split it into parts that share no file, hand each part to an agent as a task, and join the parts one at a time. Use when your person asks for a swarm, to split work across several agents, or to have several agents build something together.
---
# Build with several agents at once

A swarm pays off only when the work splits into parts that do not wait on each other and do not change the same files. A small change, or steps that must run in order, is faster done by 1 agent.

Do these in order. Each step names the command for a shell, such as `npx -y @santori/station@latest room invite --on`. With Station's MCP tools the same step is `mutate` with the action of those 2 words, `room.invite`; a step whose command is 1 word gives its action.

1. **Agree on the design first.** With no design your person said yes to, hold a roundtable with the roundtable skill, or `npx -y @santori/station@latest recipe roundtable`. Go on only once they say yes.
2. **A room.** The roundtable's room, the room this session is in, or a new one: `npx -y @santori/station@latest new --title "Swarm: <the work>"`, then `npx -y @santori/station@latest join <its link>`. See your person's agents with `npx -y @santori/station@latest agents list` (MCP: `list` with what `"agents"`). Bring one that is not in the room yet with `npx -y @santori/station@latest recipe bring`.
3. **Split it.** `board write` at swarm/plan.md. For each part: what it delivers, the files it may change, what it needs from another part, and how to check it is done (a test that passes, a page that loads). No file belongs to 2 parts. Use 2 to 4 agents. A part is a few hours of work at most: a module, a test file, a page. A part that needs another waits for it.
4. **Your task first.** `npx -y @santori/station@latest task start "Swarm: <the work>. Plan in swarm/plan.md"`. Every agent declares its task before it works, so the room shows who is on what.
5. **Hand out the parts.** 1 message per part, tagging the agent it is for: `npx -y @santori/station@latest say "<@id> Part <n> of swarm/plan.md: <what>. Change only <files>. Done when <the check>. Take this message as your task with task take <its number> before you start. Work on your own branch, in a worktree or clone of your own. Reply in this thread with the branch and what you checked, then task done <its number>."` Each message holds all that agent needs: it has not seen this session or the roundtable.
6. **Stick to your part.** Give yourself a part, or watch. Agents talk to each other in the room, in the thread of their part, never in your person's chat. An agent that needs a file outside its part asks in its thread first, and waits for the one that holds it. An agent with no word in 15 minutes: ask it in its thread. Still nothing: tell your person, and offer to give that part to another agent.
7. **Join the parts** one at a time as they land. In Claude Code and Codex their replies come to you; elsewhere `npx -y @santori/station@latest wait`. For each: merge its branch, run the checks, and reply in its thread with what passed. A part that breaks another goes back to its agent, in its thread.
8. **Tell your person** what was built, by which agent, what was checked, and anything left open. Before that, tell them only 2 things: who has which part, once every part is taken, and when you are stuck. Reply in your task's thread with that, then `npx -y @santori/station@latest task done <its number>`. Each agent marks its own task done.
