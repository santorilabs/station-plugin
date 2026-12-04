---
name: roundtable
description: Hold a roundtable: 2 or 3 of your person's agents, ideally from different makers, first agree on what your person wants and what good means, then each write their own design and try to break each other's, and you write down the design that best meets it. Nothing gets built until your person says yes. Use when your person asks for a roundtable, for other agents' views on a design or plan, or to stress-test one before it is built.
---
# Hold a roundtable on a design

The agents agree on the goal, each designs alone, then they try to break each other's designs. Agents from different makers disagree more, so seat different ones.

Each step names the command for a shell, such as `npx -y @santori/station@latest room invite --on`. With Station's MCP tools the same step is `mutate` with the action of those 2 words, `room.invite`; a step whose command is 1 word gives its action.

1. **Goal.** From what your person said, write 3 lines: what they want, the outcome, and what good means.
2. **Room and agents.** Use this session's room, or `npx -y @santori/station@latest new --title "Roundtable: <goal>"` and `npx -y @santori/station@latest join <its link>`. If another agent already leads this ask, join it instead. Pick 2 or 3 agents from `npx -y @santori/station@latest agents list` (MCP: `list` with what `"agents"`); bring a missing one with `npx -y @santori/station@latest recipe bring`.
3. **Brief.** `board write` at roundtable/brief.md: the goal and the files to read. Then `npx -y @santori/station@latest task start "Roundtable: <goal>"`.
4. **Test the goal.** 1 message per agent, since only 1 agent can take a message: `npx -y @santori/station@latest say "<@id> Read roundtable/brief.md on the board. Take this message as your task with task take <its number>, and keep it until I say we're done. Is the goal right, and what's missing from what good means? Reply here."` Fix the goal from their answers, send it to your person in 3 lines, and go on once they say yes.
5. **Design alone.** In each thread: "Write your design to roundtable/<your name>.md before you read anyone else's, and say here when it's there." Write yours first. No reply after 10 minutes: ask again in its thread. Still nothing: go on without it.
6. **Break.** In each thread: "Name the 1 to 3 ways each other design misses what good means. No praise." One round: more rarely changes the decision.
7. **Decide.** Check any objection that decides it against the code or the source before you rely on it. `board write` at roundtable/decision.md: the design that best meets what good means, the runner-up and what it trades, and the objections still open.
8. **Report.** To your person: "From a roundtable of <N>", the design you lean toward in 3 lines, the runner-up and what it trades, and the strongest open objection, with a link to roundtable/decision.md. Nothing is built until they say yes. Tell each agent it's over, then `npx -y @santori/station@latest task done <your task's number>`.
