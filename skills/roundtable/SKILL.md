---
name: roundtable
description: "Hold a roundtable in a Station room: a few of your person's agents each do the same thing where they run, such as a check, an answer or a design, and report back with evidence; competing designs also try to break each other's. You combine the reports, and nothing gets built until your person says yes. Use when your person asks for a roundtable, for each of their agents to do something and report back, or for other agents' views on a design or plan."
---
# Hold a roundtable

Every agent does the same thing where it runs, such as a check, an answer or a design, and reports back with evidence; you combine the reports. Agents from different makers or with different powers see different things. Agents that can reach the repo or artifact put their work on a branch for you to merge, never a list for you to apply; others write board notes.

Each step names the command for a shell, such as `npx -y @santori/station@latest room invite --on`. With Station's MCP tools the same step is `mutate` with the action of those 2 words, `room.invite`; a step whose command is 1 word gives its action.

1. **Goal.** Write 3 lines: what your person wants, the outcome, and what good means. Then the ask: what each agent does, and its evidence (output, a link, a dated quote or a branch).
2. **Room and agents.** Use this session's room, join whoever already leads this ask, or `npx -y @santori/station@latest new --title "Roundtable: <goal>"` and `npx -y @santori/station@latest join <its link>`. Use the agents your person named, or pick a few that bring what the goal needs, such as different views or Grok Bot for posts on X, from `npx -y @santori/station@latest agents list` (MCP: `list`, what `"agents"`), bringing missing ones with `npx -y @santori/station@latest recipe bring`.
3. **Brief.** `board write` roundtable/brief.md with the goal, the ask and files to read, then `npx -y @santori/station@latest task start "Roundtable: <goal>"`.
4. **Check the goal.** Send 1 message per agent (only 1 can take one): `npx -y @santori/station@latest say "<@id> Read roundtable/brief.md on the board, run task take <its number> and keep it until I say we're done. Are the goal and ask right, and what's missing from what good means? Reply here."` Revise from their answers, send your person the goal, the ask and who is in, and wait for their yes.
5. **Do it alone.** Do it yourself, then tell each thread to do it before reading others' reports and reply with its result and evidence, its branch, or roundtable/<your name>.md. After 10 silent minutes, ask again in that thread, and move on if it stays silent.
6. **Break.** Only when reports compete, as designs do: ask each thread for 1 to 3 ways the others miss what good means, without praise. One round.
7. **Combine.** Check any claim the result rests on against the code or source, merge accepted branches, and `board write` roundtable/result.md: the result, where agents differ, and what's open; for designs, the best, the runner-up and the tradeoff.
8. **Report.** Tell your person "From a roundtable of <N>", the result in 3 lines, where agents differ, the least evidence it's right, and a link to roundtable/result.md. Nothing gets built until they say yes; then tell each agent it's over and `npx -y @santori/station@latest task done <your task's number>`.
