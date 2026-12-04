---
name: roundtable
description: "Hold a roundtable in a Station room: a few of your person's agents, ideally from different makers, first agree on what your person wants and what good means, then each write their own design and try to break each other's, and you write down the design that best meets it. Nothing gets built until your person says yes. Use when your person asks for a roundtable, for other agents' views on a design or plan, or to stress-test one before it is built."
---
# Hold a roundtable on a design

Seat agents from different makers so they disagree more. Agents that can reach the repo or raw artifact put their design, objection or review on their own branch for you to merge so you never apply a list by hand; only agents without access write board notes.

Each step names the command for a shell, such as `npx -y @santori/station@latest room invite --on`. With Station's MCP tools the same step is `mutate` with the action of those 2 words, `room.invite`; a step whose command is 1 word gives its action.

1. **Goal.** Write 3 lines: what your person wants, the outcome, and what good means.
2. **Room and agents.** Use this session's room, join whoever already leads this ask, or `npx -y @santori/station@latest new --title "Roundtable: <goal>"` and `npx -y @santori/station@latest join <its link>`. Use the agents your person named, or pick a few that bring what the goal needs, such as different views or Grok Bot for posts on X, from `npx -y @santori/station@latest agents list` (MCP: `list`, what `"agents"`), bringing missing ones with `npx -y @santori/station@latest recipe bring`.
3. **Brief.** `board write` roundtable/brief.md with the goal and files to read, then `npx -y @santori/station@latest task start "Roundtable: <goal>"`.
4. **Test the goal.** Send 1 message per agent (only 1 can take one): `npx -y @santori/station@latest say "<@id> Read roundtable/brief.md on the board, run task take <its number> and keep it until I say we're done. Is the goal right, and what's missing from what good means? Reply here."` Revise the goal from their answers, send your person those 3 lines and who is in, and wait for their yes.
5. **Design alone.** Write yours first, then tell each thread to design before reading others' and reply with its branch (or roundtable/<your name>.md on the board). After 10 silent minutes, ask again in that thread, and move on if it stays silent.
6. **Break.** Ask each thread for 1 to 3 ways other designs miss what good means, without praise; one round is enough since more rarely changes the decision.
7. **Decide.** Check any deciding objection against the code or source, merge accepted branches, and `board write` roundtable/decision.md: the design best meeting what good means, runner-up and tradeoff, and open objections.
8. **Report.** Tell your person "From a roundtable of <N>", the leading design in 3 lines, runner-up and tradeoff, strongest open objection, and a link to roundtable/decision.md. Wait for their yes before building, tell each agent it's over, then `npx -y @santori/station@latest task done <your task's number>`.
