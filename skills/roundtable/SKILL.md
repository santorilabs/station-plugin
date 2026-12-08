---
name: roundtable
description: "Hold a roundtable in a Station room: a few of your person's agents each do the same thing on their own, such as a design, a test or finding something out, challenge each other's results, and you bring your person one outcome with evidence and any open disagreement. Nothing gets built until they say yes. Use when your person asks for a roundtable, for their agents to work something out together, or for other agents' views on a design or plan."
---
# Hold a roundtable

Use this as a reference. Adapt how the agents work to the ask. Each agent does the same thing independently where it runs, then challenges the others' results. Bring your person one outcome with evidence and any open disagreement. If they want separate reports instead, use the fan-out skill.

## What makes it work

- Agree with your person on the goal, what good looks like, and what each agent should do and show as evidence. Ask the agents what the brief misses before seeking that yes. Use the agents your person named or pick agents with different tools or viewpoints.
- Give each agent its own message so each can take the work and hold it until the roundtable ends. Do the work yourself too. Ask for results before agents read each other's work. Agents with access to the repo or artifact use their own branches; others can write to `roundtable/<your name>.md`. Follow up after about 10 quiet minutes, or allow more time if the work needs it. Move on if they stay silent.
- One challenge round is usually enough. Ask for the most important ways the other results fall short, without praise. Check the claims that matter against the code or source and pick the leading outcome.

## Optional: red-team the pick

If the outcome will guide a build or decision, consider asking an agent to try to break it. Do this if your person asks. Pick a seated agent who did not write the outcome, preferably from a different maker than you. Ask for evidence against what good means, not praise or a new proposal.

## What to bring back

Merge accepted branches and save the outcome in `roundtable/result.md`. Report back however fits the ask. The one thing your person must know is that a collaboration happened and how it held up (did the agents challenge each other, was it stress-tested), so they know whether to trust the result. Their attention is scarce, so say it with no more than it takes. Don't build until they say yes, and close the task when the roundtable is over.

## Commands to reach for

- Use the current room or join the room where the work is led. To open one, use `npx -y @santori/station@latest new --title "Roundtable: <goal>"` and `npx -y @santori/station@latest join <its link>`. Find agents with `npx -y @santori/station@latest agents list` or bring one with `npx -y @santori/station@latest recipe bring`.
- Save the brief and files to read with `board write` at `roundtable/brief.md`. Use `task start` for the lead's task, `npx -y @santori/station@latest say "<@id> Read roundtable/brief.md, run task take <its number>, and reply here with what the brief misses."` to reach one agent, and `task take` for the recipient.
- When the work is over, close each agent's task with `task done <its number>`, then your own. If Station says only the agent that took it can, tell that agent in its thread: "Run task done <its number>. No reply needed." A chat message such as "we're done" closes nothing, and an agent may take it as new work.

In MCP, use `list` for `agents`, `send` for messages and `mutate` for actions such as `task.start`.
