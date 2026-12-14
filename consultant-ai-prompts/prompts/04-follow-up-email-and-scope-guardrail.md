# 4. Follow-up email plus a reusable scope guardrail

From [Consultant AI Prompts](../README.md). Works with Claude, ChatGPT and Gemini.

**When to use:** After you have drafted a proposal, in the same chat where you diagnosed the client call (prompt 1 works well first). It gives you the email that goes with the proposal, a polite reply for out of scope requests, and a private note for the negotiation.

**Prompt**

```text
Write:
A) A follow-up email to send with the proposal. 3 subject lines, max 7 words each. Body max 140 words. Reference one specific thing the client said. Name the recommended option and why. One clear call to action with a [CONFIRM] date. No "just checking in".
B) One paragraph I can reuse if the client asks for something out of scope: friendly, firm, offers a paid change option with the price as [CONFIRM].
C) A 3-line internal note: biggest risk, what to say if they push on price, walk-away point as [CONFIRM].
```

**Example input:** Paste the prompt after your proposal draft, in the same conversation, so the AI can see the client's words and the options you offered. If you start a new chat, paste the proposal and your call notes above the prompt.

**Output tip:** Pick one of the 3 subject lines and check that the email names one specific thing the client said. Save part B somewhere easy to find, because you will need it later. Part C is for you only, never send it to the client. Replace every [CONFIRM] with a real date or price.

[Back to all 6 prompts](../README.md)

License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

Not affiliated with Anthropic, OpenAI or Google.
