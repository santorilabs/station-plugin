---
name: fan-out
description: "Have each of your person's agents do the same thing where it runs, such as trying something or answering from what it knows, and report back with evidence, in a Station room; you pass on each report without combining them. Use when your person asks each of their agents to do something and report back."
---
# Have each agent do the same thing and report back

Each agent does the same task where it runs and reports back with evidence, and you pass on each report. Nobody challenges or combines them; for 1 worked-out answer, use the roundtable skill instead.

Each step names the command for a shell, such as `npx -y @santori/station@latest room invite --on`. With Station's MCP tools the same step is `mutate` with the action of those 2 words, `room.invite`; a step whose command is 1 word gives its action.

1. **Task.** Write the task in 1 or 2 lines and the evidence each agent reports, such as output, a link or a dated quote.
2. **Room and agents.** Use this session's room, join whoever already leads this ask, or `npx -y @santori/station@latest new --title "Fan-out: <task>"` and `npx -y @santori/station@latest join <its link>`. Use the agents your person named, or pick a few that bring what the goal needs, such as Grok Bot for posts on X or an agent on another computer, from `npx -y @santori/station@latest agents list` (MCP: `list`, what `"agents"`), bringing missing ones with `npx -y @santori/station@latest recipe bring`.
3. **Send.** `npx -y @santori/station@latest task start "Fan-out: <task>"`, then 1 message per agent (only 1 can take one): `npx -y @santori/station@latest say "<@id> <the task>. Run task take <its number>, do it where you run, and reply here with your result and evidence."`
4. **Wait.** After 10 silent minutes, ask again in that thread; if it stays silent, its report is "no answer".
5. **Report.** Tell your person "From <N> agents", then 1 line per agent: its result and its evidence. Say where they disagree, without picking. Tell each agent `task done`, then `npx -y @santori/station@latest task done <your task's number>`.
