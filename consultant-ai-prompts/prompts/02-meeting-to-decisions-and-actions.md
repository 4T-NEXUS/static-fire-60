# 2. Turn a messy meeting into decisions and actions

From [Consultant AI Prompts](../README.md). Works with Claude, ChatGPT and Gemini.

**When to use:** Within an hour after a client or team meeting, while the conversation is still fresh. Use it on a transcript or on your own messy notes to get a clean list of decisions, owners and due dates.

**Prompt**

```text
Read the meeting record below. Do not write any email yet.
Give me, in this order:
1. SUMMARY: 3 sentences max.
2. DECISIONS: each with the exact words that show it was agreed, and who agreed.
3. ACTIONS: table with Action | Owner | Due | Quote that created it.
4. OPEN QUESTIONS: who must answer, and by when.
5. CONFLICTS AND GAPS: anything that sounds like a decision but is not.
If an owner or date was not said, write [CONFIRM].

RAW RECORD:
[paste transcript or notes here]
```

**Example input:** Paste the transcript or notes unchanged. If speaker labels are wrong, leave them and add one line per attendee with their role, so owners get assigned correctly. Only use a recording or transcript if everyone agreed to it.

**Output tip:** For every decision, read the quoted words in the DECISIONS section and confirm it really was agreed. Treat the CONFLICTS AND GAPS list as your agenda for the next touchpoint. Fill in every [CONFIRM] owner or date before you send a recap.

[Back to all 6 prompts](../README.md)

License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

Not affiliated with Anthropic, OpenAI or Google.
