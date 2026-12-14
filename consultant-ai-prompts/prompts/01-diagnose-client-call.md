# 1. Diagnose a client call before you price it

From [Consultant AI Prompts](../README.md). Works with Claude, ChatGPT and Gemini.

**When to use:** Right after a discovery or sales call, before you write a proposal or name a price. Use it when your notes are rough and you want to separate what the client asked for from what they actually need.

**Prompt**

```text
Read my raw notes below. Do not write a proposal yet.
Give me:
1. The client's core problem in one sentence, in their words.
2. What they want to buy (the outcome) vs what they asked for.
3. Hard constraints: deadlines, budget signals, stakeholders.
4. Red flags and scope creep risks.
5. Up to 5 questions I must answer before pricing. Mark the 2 most important.
Never invent a price, date or name. If it is not in my notes, write [CONFIRM: what is missing].

RAW NOTES:
[paste call notes here]
```

**Example input:** Paste your raw call notes as they are, including half sentences and loose numbers. Add the attendee names if you have them.

**Output tip:** Check item 2 first: if what they want to buy differs from what they asked for, your proposal should lead with the outcome. Then answer the questions marked as most important in item 5 before you price anything. Anything tagged [CONFIRM] is a fact you still need from the client.

[Back to all 6 prompts](../README.md)

License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

Not affiliated with Anthropic, OpenAI or Google.
