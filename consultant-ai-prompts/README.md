# Consultant AI Prompts: 6 copy-paste prompts for consultants and freelancers

Six practical prompts for consultants, freelancers and agency operators. They turn client call notes, meeting transcripts, inboxes and your own documents into clear diagnoses, action lists, weekly plans, follow-up emails and a writing voice profile. Works with Claude, ChatGPT and Gemini.

**How to use**

- Open any AI chat, paste a prompt, and replace the text in [brackets].
- Every prompt tells the AI to write [CONFIRM] instead of guessing a price, date, name or owner.
- Before you send anything to a client, search the answer for CONFIRM and fill in each gap yourself.

## Contents

1. [Diagnose a client call before you price it](#1-diagnose-a-client-call-before-you-price-it)
2. [Turn a messy meeting into decisions and actions](#2-turn-a-messy-meeting-into-decisions-and-actions)
3. [Build your week from an inbox dump](#3-build-your-week-from-an-inbox-dump)
4. [Follow-up email plus a reusable scope guardrail](#4-follow-up-email-plus-a-reusable-scope-guardrail)
5. [Test an AI knowledge assistant before you trust it](#5-test-an-ai-knowledge-assistant-before-you-trust-it)
6. [Capture your own writing voice once](#6-capture-your-own-writing-voice-once)

## 1. Diagnose a client call before you price it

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

Separate file: [prompts/01-diagnose-client-call.md](prompts/01-diagnose-client-call.md)

## 2. Turn a messy meeting into decisions and actions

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

Separate file: [prompts/02-meeting-to-decisions-and-actions.md](prompts/02-meeting-to-decisions-and-actions.md)

## 3. Build your week from an inbox dump

**When to use:** At the start of the week, or on Sunday evening, when your inbox, chat messages and notes have piled up and you need one clear plan.

**Prompt**

```text
Here is this week's raw dump of emails, messages and notes. Build my Weekly Command Center.
Output exactly:
1. HEADLINE (2 sentences): the one thing that makes this week a success, and the biggest risk.
2. ACTION BOARD (table): Action | Bucket (DO NOW, SCHEDULE, DELEGATE, REPLY ONLY) | Impact | Due | Effort | Source.
3. RISK RADAR (max 5 bullets).
4. DROPPED items, 5-word reasons.
Only use facts in the dump. Tag every unclear deadline [CONFIRM].

RAW DUMP:
[paste here]
```

**Example input:** Copy this week's emails, messages and notes into one block. Remove passwords, bank details and anything you are not allowed to share.

**Output tip:** Start with the HEADLINE, then work only from the DO NOW bucket on the ACTION BOARD. Look at DROPPED items once to make sure nothing important was cut. Resolve any deadline tagged [CONFIRM] before you commit to it.

Separate file: [prompts/03-weekly-command-center.md](prompts/03-weekly-command-center.md)

## 4. Follow-up email plus a reusable scope guardrail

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

Separate file: [prompts/04-follow-up-email-and-scope-guardrail.md](prompts/04-follow-up-email-and-scope-guardrail.md)

## 5. Test an AI knowledge assistant before you trust it

**When to use:** After you set up an AI assistant or project that answers from your own files (price list, terms, past proposals, FAQs), and before you rely on its answers with clients.

**Prompt**

```text
Answer these 10 questions using only my files. For each give: a confidence label, the answer in 2 sentences max, and a SOURCE line (file name and section).
If the answer is not in my files, reply exactly: "Not in your documents."

1. [question you already know the answer to]
2. ...
10. [question]

Pass mark: 9 of 10 correct, and both trap questions answered "Not in your documents."
```

**Example input:** Write 10 questions whose correct answers you already know. Make 2 of them trap questions about things that are definitely not in your files, for example a service you do not offer.

**Output tip:** Score it against the pass mark in the prompt: 9 of 10 correct, and both trap questions answered "Not in your documents." If a wrong answer cites an old file, remove duplicate or outdated documents and run the test again. Open the SOURCE file for any answer you plan to reuse.

Separate file: [prompts/05-test-knowledge-assistant.md](prompts/05-test-knowledge-assistant.md)

## 6. Capture your own writing voice once

**When to use:** Once, before you ask AI to draft posts, emails or proposals for you. The voice profile can be saved and pasted into future chats so drafts sound like you.

**Prompt**

```text
Below are 3 samples of my real writing. Produce a VOICE PROFILE I can save:
1. Sentence length and rhythm, with an example.
2. Words I use often, and words I would never use.
3. How I open and close.
4. Formality from 1 to 5.
5. Things that would sound fake for me.
6. A 60-word paragraph about my work in my voice, so I can check you got it.

SAMPLES:
[sample 1]
---
[sample 2]
---
[sample 3]
```

**Example input:** Use 3 samples you wrote yourself, without AI help, such as a client email, a proposal intro and a post. Keep the --- separators between samples.

**Output tip:** Read item 6, the 60-word paragraph. If it sounds like you, save the profile. If it does not, tell the AI which lines feel wrong and ask it to revise the profile. Use item 5, the list of things that would sound fake, as a quick check on every future draft.

Separate file: [prompts/06-capture-writing-voice.md](prompts/06-capture-writing-voice.md)

## Contributing

Improvements are welcome. Open an issue or a pull request with a clearer wording, a fix, or a note on how a prompt behaved in a specific AI chat. Please keep the [CONFIRM] rule, keep prompts free of invented facts, and do not add sales links.

## License

These prompts are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). You may share and adapt them, including commercially, as long as you give credit.

Want the printable card plus the full guided system? Free card: https://claudestepbystep.gumroad.com/l/prompt-card?ref=github

Not affiliated with Anthropic, OpenAI or Google.
