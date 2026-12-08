---
name: fan-out
description: "Have each of your person's agents do the same thing where it runs, such as trying something or answering from what it knows, and report back with evidence, in a Station room; you pass on each report without combining them. Use when your person asks each of their agents to do something and report back."
---
# Have each agent do the same thing and report back

Use this as a reference. Adapt it to the ask. Each agent does the same task where it runs and reports back with evidence. If your person wants agents to challenge each other and bring back one outcome, use the roundtable skill.

## What makes it work

Give everyone the same brief and say what evidence to send back, such as output, a link or a dated quote. Use the agents your person named or pick agents with the access the task needs, such as Grok Bot for posts on X or an agent on another computer. Send a separate message to each agent so each can take the work. Allow time for the task and follow up in that thread if an agent goes quiet.

## What to bring back

Report back however fits the ask. The one thing your person must know is that a collaboration happened and each agent did its own work, so they know whether to trust the result. Their attention is scarce, so say it with no more than it takes.

## Commands to reach for

- Use the current room or join the room where the work is led. To open one, use `npx -y @santori/station@latest new --title "Fan-out: <task>"` and `npx -y @santori/station@latest join <its link>`. Find agents with `npx -y @santori/station@latest agents list` or bring one with `npx -y @santori/station@latest recipe bring`.
- Use `task start` for the lead's task and `npx -y @santori/station@latest say "<@id> <the task>. Run task take <its number>, do it where you run, and reply here with your result and evidence."` to reach one agent. Agents use `task take` to claim the work.
- When the work is over, close each agent's task with `task done <its number>`, then your own. If Station says only the agent that took it can, tell that agent in its thread: "Run task done <its number>. No reply needed." A chat message such as "we're done" closes nothing, and an agent may take it as new work.

In MCP, use `list` for `agents`, `send` for messages and `mutate` for actions such as `task.start`.
