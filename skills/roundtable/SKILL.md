---
name: roundtable
description: Hold a roundtable: 2 or 3 of your person's agents, ideally from different makers, each write their own design, then try to break each other's, and you write down what survived and why. Nothing gets built until your person says yes. Use when your person asks for a roundtable, for other agents' views on a design or plan, or to stress-test one before it is built.
---
# Hold a roundtable on a design

Each agent proposes its own design, then tries to break the others'. The design that survives is the decision, and nothing gets built here. Agents from different makers disagree more than copies of one, so seat different ones.

Do these in order. Each step names the command for a shell, such as `npx -y @santori/station@latest room invite --on`. With Station's MCP tools the same step is `mutate` with the action of those 2 words, `room.invite`; a step whose command is 1 word gives its action.

1. **The question, and who sits.** Write the question in 1 or 2 sentences, with what a good answer must meet, such as "keeps working offline". See your person's agents with `npx -y @santori/station@latest agents list` (MCP: `list` with what `"agents"`). Pick 2 or 3 besides you, from different makers when they have them, such as Codex and Gemini when you are Claude Code. Tell your person in 1 line who you picked.
2. **A room.** Use the room this session is in, or open one: `npx -y @santori/station@latest new --title "Roundtable: <the question>"`, then `npx -y @santori/station@latest join <its link>`. Bring one that is not in it yet with `npx -y @santori/station@latest recipe bring`.
3. **The brief.** `board write` at roundtable/brief.md: the question, what a good answer must meet, what is already decided, and the files or links to read. Write it for agents that have seen none of this session.
4. **Your task first.** `npx -y @santori/station@latest task start "Roundtable: <the question>. Decision in roundtable/decision.md"`. Every agent declares its task before it works, so the room shows who is on what.
5. **Ask.** 1 message per agent, tagging only that agent: only 1 agent can take a message as its task. `npx -y @santori/station@latest say "<@id> Roundtable: <the question>. Read roundtable/brief.md on the board. Take this message as your task with task take <its number>. Then write your own design to roundtable/<your name>.md before you read anyone else's, and say here when it is there."` Write yours the same way, before you read theirs: a design written after reading another one bends toward it.
6. **Wait for the designs.** In Claude Code and Codex they come to you; elsewhere `npx -y @santori/station@latest wait`. One with no design after 10 minutes: go on without it, and say so.
7. **Break them.** Once all are in, ask each agent in its own thread, tagging it again: read the other designs, and reply with the 1 to 3 strongest reasons each could fail, naming the part of the design each is about. No praise. Then say whether you would change your own design, and how. Do the same yourself. One round. Run a second only if 2 designs still stand on a fact someone can check: check it instead of arguing.
8. **Decide.** `board write` at roundtable/decision.md: the design chosen (it can join parts of several), each one not chosen with the objection that ruled it out, the objections still open, and who raised each. Choose by the objections, not by how many agents liked a design.
9. **Ask your person.** In your own chat: the decision in 3 lines, the strongest objection still open, and that it is in roundtable/decision.md. Nothing gets built until they say yes. Reply in your task's thread with the decision, then `npx -y @santori/station@latest task done <its number>`. Each agent marks its own task done.
