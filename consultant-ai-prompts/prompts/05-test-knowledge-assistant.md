# 5. Test an AI knowledge assistant before you trust it

From [Consultant AI Prompts](../README.md). Works with Claude, ChatGPT and Gemini.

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

[Back to all 6 prompts](../README.md)

License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

Not affiliated with Anthropic, OpenAI or Google.
