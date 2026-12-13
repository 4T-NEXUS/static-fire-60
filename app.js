/* ============================================================
   SITE CONFIG · the only block to edit at go-live.
   GUMROAD_URL: paste the Gumroad product link (e.g. https://NAME.gumroad.com/l/static-fire-60).
                Empty = checkout button shows the prototype modal.
   EMAIL_FORM_ENDPOINT: paste FormSubmit (https://formsubmit.co/ajax/YOUR_EMAIL) or Formspree (https://formspree.io/f/XXXXXXX).
                Empty = email form stays in local prototype mode, nothing is sent.
   ============================================================ */
const SITE_CONFIG = {
  BRAND_NAME: "STATIC FIRE 60",
  GUMROAD_URL: "https://claudestepbystep.gumroad.com/l/static-fire-60",
  EMAIL_FORM_ENDPOINT: "https://formsubmit.co/ajax/106ae2265f5bef623b679fa186ea50b3"
};

/* STATIC FIRE 60 · Mission 00. Static site, no backend. */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  /* ---------- Data ---------- */
  var PAYLOADS = [
    {
      id: "proposal", code: "PL-01", name: "Client Proposal Engine",
      desc: "Turn messy discovery-call notes into a client-ready proposal.",
      task: "Turn my messy discovery-call notes into a clear, client-ready proposal.",
      role: "proposal strategist and senior consultant",
      labels: ["Business type", "Client problem (paste raw call notes)", "Target outcome"],
      placeholders: ["e.g. Boutique brand design studio", "Paste what the client said, typos and all", "e.g. Signed 6-week rebrand project"],
      sections: ["1. What we heard (the client's problem in their own words)", "2. Recommended approach (2 to 3 phases with timelines)", "3. Scope and deliverables (bullets)", "4. Investment options (3 tiers, fees left as [CONFIRM])", "5. Next step (one clear call to action)", "6. Open questions (max 3, only if critical info is missing)"],
      presets: [
        { label: "Design studio", v: ["Boutique brand design studio (3 people)", "Call w/ Jen, founder of a DTC skincare brand. Sales flat 2 quarters. Packaging looks 'cheap next to competitors'. Launching in Target stores in spring, needs new look before. Budget not discussed. Worried about timeline. Wants to keep the logo if possible", "Signed 6-week packaging refresh before the retail launch"] },
        { label: "Bookkeeping firm", v: ["Bookkeeping and fractional CFO firm", "Owner of a 2-location dental clinic. Books 4 months behind. Doesn't know real profit per location. Accountant is annoyed, tax deadline coming. Uses QuickBooks badly. Wants monthly reports he can actually read", "Monthly bookkeeping retainer plus a cleanup project"] }
      ]
    },
    {
      id: "digest", code: "PL-02", name: "Weekly Executive Ops Digest",
      desc: "Turn scattered team updates into a one-page Monday brief.",
      task: "Turn my scattered weekly team updates into a one-page executive operations digest.",
      role: "chief of staff",
      labels: ["Business type", "Scattered updates (paste raw notes, Slack, emails)", "Target outcome"],
      placeholders: ["e.g. 12-person marketing agency", "Paste raw updates from the week", "e.g. 5-minute Monday read for the founder"],
      sections: ["1. Headline (the week in one sentence)", "2. Wins (max 3 bullets)", "3. Risks and blockers (owner + next action each)", "4. Numbers that moved (only those in my notes)", "5. Decisions needed from leadership", "6. Next week's top 3 priorities"],
      presets: [
        { label: "Marketing agency", v: ["12-person performance marketing agency", "Acme renewal call went well, wants proposal by Fri. Designer out sick 3 days, 2 deliverables late. New Meta campaign for Halo CPA down 18%. Hired a junior copywriter, starts Mon. Invoice from Bolt Co 45 days overdue. Need to decide on the new project tool", "A 5-minute Monday read for the founder"] },
        { label: "E-commerce brand", v: ["E-commerce home goods brand", "Warehouse shipped 1,240 orders, 3 day delay on the blue throw. Returns up on candles, customers say 'scent too weak'. Email list grew. Influencer post went live Thurs, good comments. Supplier wants price increase in Jan. Site checkout bug on Safari fixed Tues", "One-page brief for the Monday leadership call"] }
      ]
    },
    {
      id: "followup", code: "PL-03", name: "High-Reply Follow-Up Sequence",
      desc: "Revive a stalled lead with a 3-touch follow-up that gets answers.",
      task: "Write a 3-message follow-up sequence that revives a stalled lead without sounding desperate.",
      role: "B2B sales copywriter who specializes in follow-ups",
      labels: ["Business type", "Lead context (what happened, when it went quiet)", "Target outcome"],
      placeholders: ["e.g. Freelance UX consultant", "What you sent, what they said, when they went silent", "e.g. Book a 20-minute call"],
      sections: ["Message 1 (day 0): subject line + under 90 words, adds new value", "Message 2 (day 4): subject line + under 70 words, one easy yes/no question", "Message 3 (day 10): subject line + under 60 words, polite close-the-loop", "For each: the one-line reason it works", "Open questions (max 3, only if critical info is missing)"],
      presets: [
        { label: "UX consultant", v: ["Freelance UX consultant for SaaS", "Sent a proposal to Mark, Head of Product at a fintech startup, 3 weeks ago for a checkout redesign. He said 'looks great, will review with the team'. Silence since. Their app reviews still complain about checkout", "Get a reply and book a 20-minute call"] },
        { label: "Interior designer", v: ["Residential interior design studio", "Couple renovating a townhouse. Loved the moodboard on our first meeting 2 weeks ago, asked for a quote, I sent it. No reply. They mentioned moving in by March", "Reopen the conversation and schedule a site visit"] }
      ]
    }
  ];

  var BLOCKS = [
    { id: "role", c: "role", name: "ROLE & CALIBRATION", why: "Anchors real expertise and forces a diagnosis before writing. Stops shallow, one-size-fits-all answers." },
    { id: "guard", c: "guard", name: "GUARDRAILS & NO-FLUFF", why: "Bans filler phrases and invented facts. Gaps get flagged as [CONFIRM] instead of made up." },
    { id: "tone", c: "tone", name: "TONE & VOICE", why: "Locks a calm, human voice so it sounds like you, not a chatbot." },
    { id: "out", c: "out", name: "STRUCTURED OUTPUT", why: "Fixes the exact sections, so every run is consistent and ready to send." }
  ];

  var MANIFEST = [
    ["Client Proposal & Scope Engine", "Messy call notes in, priced proposal, scope and follow-up email out.", "live"],
    ["Inbox & Weekly Ops Command Center", "Scattered emails and notes into a ranked weekly board and reply drafts.", "live"],
    ["Authority Content Factory", "One client win into two weeks of human-sounding posts and a mini-guide.", "live"],
    ["Meeting-to-Action Pipeline", "Turn any call transcript into decisions, owners and follow-ups."],
    ["Your Knowledge Copilot", "Answer questions from your own docs using a Claude Project."],
    ["Client Onboarding Kit", "Welcome email, intake form and kickoff agenda in one run."],
    ["Market Recon Brief", "A clean competitor and market snapshot for any decision."],
    ["SOP Writer", "Turn how you work into documented, repeatable procedures."],
    ["Metrics Narrator", "Turn a spreadsheet export into a plain-English performance story."],
    ["Your Ops Stack", "Chain your missions into one repeatable weekly system."]
  ];

  var STAGE_CLOCK = { 1: "T-15:00", 2: "T-10:00", 3: "T-05:00", 4: "T-00:00" };
  var STAGE_STATUS = { 1: "GO FOR PAYLOAD", 2: "ASSEMBLING", 3: "PRE-FLIGHT", 4: "LIFTOFF" };

  var state = {
    stage: 1, payload: 0, inputs: ["", "", ""],
    blocks: { role: false, guard: false, tone: false, out: false },
    copied: false, simDone: false, startedAt: Date.now()
  };

  /* ---------- Stage 1 ---------- */
  function renderPayloads() {
    var list = $("#payloadList");
    list.innerHTML = PAYLOADS.map(function (p, i) {
      return '<button type="button" class="payload" role="radio" aria-checked="' + (i === state.payload) + '" data-i="' + i + '">' +
        '<span class="payload-id"><span>' + p.code + '</span><span class="radio"></span></span>' +
        '<span class="payload-name">' + esc(p.name) + '</span>' +
        '<span class="payload-desc">' + esc(p.desc) + '</span></button>';
    }).join("");
    $$(".payload", list).forEach(function (b) {
      b.addEventListener("click", function () { selectPayload(+b.dataset.i); });
    });
  }
  function selectPayload(i) {
    var changed = i !== state.payload;
    state.payload = i;
    var p = PAYLOADS[i];
    $$(".payload").forEach(function (b, j) { b.setAttribute("aria-checked", String(j === i)); });
    ["#f1l", "#f2l", "#f3l"].forEach(function (s, k) { $(s).textContent = p.labels[k]; });
    ["#f1", "#f2", "#f3"].forEach(function (s, k) { $(s).placeholder = p.placeholders[k]; });
    $("#presetBtns").innerHTML = '<span class="mono small muted">LOAD SAMPLE:</span>' + p.presets.map(function (pr, k) {
      return '<button type="button" class="btn btn-chip" data-k="' + k + '">' + esc(pr.label) + '</button>';
    }).join("");
    $$("#presetBtns .btn-chip").forEach(function (b) {
      b.addEventListener("click", function () { loadPreset(+b.dataset.k); });
    });
    if (changed) { state.inputs = ["", "", ""]; syncInputs(); state.simDone = false; }
    $("#heroPayload").textContent = p.name;
    validate1();
  }
  function loadPreset(k) {
    state.inputs = PAYLOADS[state.payload].presets[k].v.slice();
    syncInputs(); validate1();
    toast("SAMPLE LOADED");
  }
  function syncInputs() { ["#f1", "#f2", "#f3"].forEach(function (s, k) { $(s).value = state.inputs[k]; }); }
  function readInputs() { state.inputs = ["#f1", "#f2", "#f3"].map(function (s) { return $(s).value.trim(); }); }
  function validate1() {
    readInputs();
    var ok = state.inputs.every(function (v) { return v.length > 1; });
    $("#s1hint").textContent = ok ? "PAYLOAD READY · GO" : "Fill all 3 fields or load a sample.";
    $("#s1hint").classList.toggle("ok-text", ok);
    return ok;
  }

  /* ---------- Prompt assembly ---------- */
  function promptParts() {
    var p = PAYLOADS[state.payload], v = state.inputs;
    var parts = [];
    parts.push({ k: "brief", label: "MISSION BRIEF", text:
      "TASK: " + p.task + "\n\nMy business: " + (v[0] || "[business type]") +
      "\n" + p.labels[1].replace(/ \(.*\)/, "") + " (raw notes):\n" + (v[1] || "[notes]") +
      "\nTarget outcome: " + (v[2] || "[target outcome]") });
    if (state.blocks.role) parts.push({ k: "role", label: "ROLE & CALIBRATION", text:
      "Act as a " + p.role + " who has worked with many businesses like mine (" + (v[0] || "my industry") + "). " +
      "Before writing, silently identify: the real underlying problem, who decides, and what success looks like in their words. Write only after that diagnosis." });
    if (state.blocks.guard) parts.push({ k: "guard", label: "GUARDRAILS & NO-FLUFF", text:
      "Rules:\n- No filler or hype words (\"unlock\", \"leverage\", \"game-changer\", \"in today's fast-paced world\").\n" +
      "- Never invent facts, numbers, prices or names that are not in my notes. Mark every gap as [CONFIRM: what is missing].\n" +
      "- If critical information is missing, ask up to 3 questions at the end instead of guessing." });
    if (state.blocks.tone) parts.push({ k: "tone", label: "TONE & VOICE", text:
      "Voice: confident, warm, plain English. Short sentences. Sound like a trusted expert talking to a busy owner. Use the vocabulary of " + (v[0] || "my industry") + ". No exclamation marks." });
    if (state.blocks.out) parts.push({ k: "out", label: "STRUCTURED OUTPUT", text:
      "Format the answer in Markdown with exactly these sections:\n" + p.sections.map(function (s) { return "- " + s; }).join("\n") });
    return parts;
  }
  function promptText() { return promptParts().map(function (x) { return x.text; }).join("\n\n"); }
  function armedCount() { return BLOCKS.filter(function (b) { return state.blocks[b.id]; }).length; }

  /* ---------- Stage 2 ---------- */
  function renderBlocks() {
    $("#blockList").innerHTML = BLOCKS.map(function (b) {
      return '<button type="button" class="block" data-c="' + b.c + '" data-id="' + b.id + '" aria-pressed="' + state.blocks[b.id] + '">' +
        '<span><span class="block-name">' + b.name + '</span><br><span class="block-state">' + (state.blocks[b.id] ? "ARMED" : "STANDBY") + '</span></span>' +
        '<span class="switch" aria-hidden="true"></span>' +
        '<span class="block-why">' + esc(b.why) + '</span></button>';
    }).join("");
    $$("#blockList .block").forEach(function (el) {
      el.addEventListener("click", function () {
        state.blocks[el.dataset.id] = !state.blocks[el.dataset.id];
        state.simDone = false;
        renderBlocks(); renderPrompt();
      });
    });
  }
  function renderPrompt() {
    var parts = promptParts();
    var html = parts.map(function (x) {
      return '<span class="seg seg-' + x.k + '"><span class="seg-label">' + x.label + '</span>' + esc(x.text) + '</span>';
    }).join("");
    BLOCKS.forEach(function (b) { if (!state.blocks[b.id]) html += '<span class="seg-off">+ ' + b.name + ' · standby</span>'; });
    $("#promptView").innerHTML = html;
    var n = armedCount();
    var integ = $("#integrity");
    integ.textContent = "SYSTEMS " + n + "/4" + (n === 4 ? " · NOMINAL" : "");
    integ.classList.toggle("full", n === 4);
    $("#s2hint").textContent = n === 4 ? "ALL SYSTEMS ARMED" : "Arm all 4 for best results (" + n + "/4)";
    $("#s2hint").classList.toggle("ok-text", n === 4);
  }

  /* ---------- Stage 3 ---------- */
  function copyPrompt() {
    var text = promptText();
    var done = function () {
      state.copied = true;
      var s = $("#copyStatus"); s.textContent = "COPIED TO CLIPBOARD · " + text.length + " CHARS"; s.classList.add("ok");
      toast("COPIED TO CLIPBOARD");
      var first = $$(".pf")[0]; if (first && !first.checked) { first.checked = true; updateChecks(); }
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done, function () { fallbackCopy(text); done(); });
    } else { fallbackCopy(text); done(); }
  }
  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(ta);
  }

  function bullets(raw, max) {
    var bits = raw.split(/[.;\n]+|,\s(?=[A-Z])/).map(function (s) { return s.trim(); }).filter(function (s) { return s.length > 3; });
    return bits.slice(0, max).map(function (s) { return s.charAt(0).toUpperCase() + s.slice(1); });
  }
  function simOutput() {
    var p = PAYLOADS[state.payload], v = state.inputs, B = state.blocks;
    var L = [];
    L.push(["c", "// telemetry: payload " + p.code + " · systems armed " + armedCount() + "/4"]);
    if (!B.out) L.push(["w", "// warning: STRUCTURED OUTPUT on standby. Real output will be less predictable."]);
    if (!B.guard) L.push(["w", "// warning: GUARDRAILS on standby. Expect filler and guessed details."]);
    L.push(["", ""]);
    var b = bullets(v[1], 3);
    if (p.id === "proposal") {
      L.push(["h", "# Proposal: " + v[2]]);
      L.push(["", "Prepared by: " + v[0]]);
      L.push(["", ""]);
      L.push(["h", "## 1. What we heard"]);
      b.forEach(function (x) { L.push(["", "- " + x]); });
      L.push(["h", "## 2. Recommended approach"]);
      L.push(["", "Phase 1 · Diagnose (week 1): audit, align on goals and success measures"]);
      L.push(["", "Phase 2 · Build (weeks 2 to 4): core deliverables, one review round"]);
      L.push(["", "Phase 3 · Launch (final weeks): finalize, hand over, support"]);
      L.push(["h", "## 3. Scope and deliverables"]);
      L.push(["", "- Deliverables mapped to: " + v[2]]);
      L.push(["h", "## 4. Investment options"]);
      L.push(["", "| Option   | Scope              | Fee                  |"]);
      L.push(["", "| Core     | Essentials only    | [CONFIRM: your fee]  |"]);
      L.push(["", "| Standard | Core + extras      | [CONFIRM: your fee]  |"]);
      L.push(["", "| Premium  | Full scope + support | [CONFIRM: your fee] |"]);
      L.push(["h", "## 5. Next step"]);
      L.push(["", "Reply \"go\" and we book the kickoff this week."]);
      if (B.guard) { L.push(["h", "## 6. Open questions"]); L.push(["", "1. What budget range is approved? 2. Who signs off? 3. Hard deadline date?"]); }
    } else if (p.id === "digest") {
      L.push(["h", "# Weekly Ops Digest · " + v[0]]);
      L.push(["", "Built for: " + v[2]]);
      L.push(["", ""]);
      L.push(["h", "## 1. Headline"]);
      L.push(["", (b[0] || "Steady week") + ", with a few items needing a decision."]);
      L.push(["h", "## 2. Wins"]);
      bullets(v[1], 6).slice(0, 2).forEach(function (x) { L.push(["", "- " + x]); });
      L.push(["h", "## 3. Risks and blockers"]);
      bullets(v[1], 6).slice(2, 4).forEach(function (x) { L.push(["", "- " + x + " · Owner: [CONFIRM] · Next: [CONFIRM]"]); });
      L.push(["h", "## 4. Numbers that moved"]);
      var nums = v[1].match(/[^.;\n]*\d[^.;\n]*/g) || [];
      if (nums.length) nums.slice(0, 3).forEach(function (x) { L.push(["", "- " + x.trim()]); }); else L.push(["", "- [CONFIRM: no numbers in notes]"]);
      L.push(["h", "## 5. Decisions needed"]);
      L.push(["", "- " + (bullets(v[1], 8).slice(-1)[0] || "[CONFIRM]")]);
      L.push(["h", "## 6. Next week's top 3"]);
      L.push(["", "1. ... 2. ... 3. ... (ranked by impact on: " + v[2] + ")"]);
    } else {
      L.push(["h", "# Follow-up sequence · goal: " + v[2]]);
      L.push(["", ""]);
      L.push(["h", "## Message 1 · day 0"]);
      L.push(["", "Subject: A quick idea before you decide"]);
      L.push(["", "Context recap: " + (b[0] || "our last conversation") + ". One new insight that makes the decision easier..."]);
      L.push(["c", "Why it works: leads with value, not \"just checking in\"."]);
      L.push(["h", "## Message 2 · day 4"]);
      L.push(["", "Subject: Still a priority?"]);
      L.push(["", "One easy yes/no question tied to: " + v[2]]);
      L.push(["c", "Why it works: a binary question is easy to answer."]);
      L.push(["h", "## Message 3 · day 10"]);
      L.push(["", "Subject: Closing the loop"]);
      L.push(["", "Polite close, door left open, no guilt."]);
      L.push(["c", "Why it works: loss of option often triggers a reply."]);
    }
    L.push(["", ""]);
    L.push(["o", "// preview complete · paste the Master Prompt into Claude Desktop for the real thing"]);
    return L;
  }
  var simTimer = null;
  function runSim() {
    clearInterval(simTimer);
    var lines = simOutput(), view = $("#simView"), i = 0;
    view.innerHTML = "";
    $("#simBtn").textContent = "Streaming...";
    var cls = { h: "h", w: "warn", c: "muted", o: "ok", "": "" };
    simTimer = setInterval(function () {
      var cur = view.querySelector(".cursor"); if (cur) cur.remove();
      if (i >= lines.length) {
        clearInterval(simTimer); state.simDone = true;
        $("#simBtn").textContent = "Re-run simulation";
        var second = $$(".pf")[1]; if (second && !second.checked) { second.checked = true; updateChecks(); }
        return;
      }
      var ln = lines[i++];
      var span = document.createElement("span");
      if (cls[ln[0]]) span.className = cls[ln[0]];
      span.textContent = ln[1] + "\n";
      view.appendChild(span);
      var c = document.createElement("span"); c.className = "cursor"; view.appendChild(c);
      view.scrollTop = view.scrollHeight;
    }, 70);
  }
  function updateChecks() {
    var boxes = $$(".pf"), n = boxes.filter(function (b) { return b.checked; }).length;
    $("#checkCount").textContent = n + "/3";
    var btn = $("#liftoffBtn"), armed = n === 3;
    btn.disabled = !armed; btn.classList.toggle("is-armed", armed);
    btn.querySelector(".launch-label").textContent = armed ? "INITIATE LIFTOFF" : "LIFTOFF LOCKED · " + n + "/3";
  }

  /* ---------- Stage 4 ---------- */
  function patchSVG() {
    return '<svg viewBox="0 0 200 200" role="img" aria-label="Mission 00 patch: First launch verified">' +
      '<defs><path id="arcTop" d="M 30 100 A 70 70 0 0 1 170 100"/><path id="arcBot" d="M 21 100 A 79 79 0 0 0 179 100"/>' +
      '<linearGradient id="pg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#151B2B"/><stop offset="1" stop-color="#0A0D14"/></linearGradient>' +
      '<linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF6B2C"/><stop offset="1" stop-color="#FF6B2C" stop-opacity="0"/></linearGradient></defs>' +
      '<circle cx="100" cy="100" r="96" fill="url(#pg)" stroke="#38BDF8" stroke-width="2"/>' +
      '<circle cx="100" cy="100" r="88" fill="none" stroke="#2A3347" stroke-width="1"/>' +
      '<circle cx="100" cy="100" r="54" fill="none" stroke="#38BDF8" stroke-opacity=".35" stroke-dasharray="2 4"/>' +
      '<ellipse cx="100" cy="104" rx="62" ry="18" fill="none" stroke="#38BDF8" stroke-opacity=".55" transform="rotate(-18 100 104)"/>' +
      '<circle cx="155" cy="86" r="3.2" fill="#38BDF8"/>' +
      '<path d="M100 58 C108 68 111 82 111 98 L111 118 L89 118 L89 98 C89 82 92 68 100 58 Z" fill="#E6EAF2"/>' +
      '<path d="M89 106 L80 122 L89 118 Z M111 106 L120 122 L111 118 Z" fill="#FF6B2C"/>' +
      '<circle cx="100" cy="86" r="5" fill="#090B10" stroke="#38BDF8" stroke-width="1.5"/>' +
      '<path d="M92 120 L108 120 L104 146 L100 152 L96 146 Z" fill="url(#fl)"/>' +
      '<text font-family="JetBrains Mono, monospace" font-size="12.5" font-weight="700" letter-spacing="3" fill="#E6EAF2"><textPath href="#arcTop" startOffset="50%" text-anchor="middle">MISSION 00</textPath></text>' +
      '<text font-family="JetBrains Mono, monospace" font-size="9" font-weight="500" letter-spacing="2" fill="#38BDF8"><textPath href="#arcBot" startOffset="50%" text-anchor="middle">' + esc(SITE_CONFIG.BRAND_NAME) + ' · VERIFIED</textPath></text>' +
                  '<g fill="#FF6B2C"><circle cx="24" cy="92" r="2"/><circle cx="176" cy="92" r="2"/></g>' +
      '</svg>';
  }
  function renderManifest() {
    $("#manifest").innerHTML = MANIFEST.map(function (m, i) {
      var id = (i + 1 < 10 ? "0" : "") + (i + 1);
      var st = m[2] === "live" ? '<span class="m-status m-live">LIVE</span>' : '<span class="m-status">BI-WEEKLY DROP</span>';
      return '<li><span class="m-id">M-' + id + '</span><span class="m-name">' + esc(m[0]) + ' ' + st + '</span><span class="m-desc">' + esc(m[1]) + '</span></li>';
    }).join("");
  }
  function blueprintMd() {
    var p = PAYLOADS[state.payload], v = state.inputs, d = new Date().toISOString().slice(0, 10);
    return [
      "# " + SITE_CONFIG.BRAND_NAME + " · Prompt Blueprint",
      "## Mission 00: " + p.name,
      "",
      "Generated: " + d + "  ",
      "Systems armed: " + armedCount() + "/4 (" + BLOCKS.filter(function (b) { return state.blocks[b.id]; }).map(function (b) { return b.name; }).join(", ") + ")",
      "",
      "## Your inputs",
      "- **" + p.labels[0] + ":** " + v[0],
      "- **" + p.labels[1] + ":** " + v[1],
      "- **" + p.labels[2] + ":** " + v[2],
      "",
      "## Master Prompt",
      "Copy everything inside the block below.",
      "",
      "~~~text",
      promptText(),
      "~~~",
      "",
      "## How to use it in Claude Desktop",
      "1. Open Claude Desktop and start a new chat.",
      "2. Paste the Master Prompt and press Enter.",
      "3. Answer any [CONFIRM] items or questions, then ask for one revision if needed.",
      "",
      "## Reuse it every time",
      "- Swap only the raw notes in the MISSION BRIEF; keep the other blocks as they are.",
      "- Tip: create a Claude Project and paste everything except the MISSION BRIEF into its instructions. Then each new chat only needs fresh notes.",
      "",
      "---",
      SITE_CONFIG.BRAND_NAME + " · Built for Claude Desktop · Independent product, not affiliated with Anthropic."
    ].join("\n");
  }
  function downloadBlueprint() {
    var blob = new Blob([blueprintMd()], { type: "text/markdown;charset=utf-8" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = SITE_CONFIG.BRAND_NAME.toLowerCase().replace(/[^a-z0-9]+/g, "-") + "-mission-00-" + PAYLOADS[state.payload].id + "-blueprint.md";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1500);
    toast("BLUEPRINT DOWNLOADED");
  }

  /* ---------- Navigation ---------- */
  function go(n) {
    state.stage = n;
    $$(".stage").forEach(function (s) { s.classList.toggle("is-visible", +s.dataset.stage === n); });
    $$(".node").forEach(function (nd) {
      var k = +nd.dataset.node;
      nd.classList.toggle("is-active", k === n && n < 4);
      nd.classList.toggle("is-done", k < n || n === 4);
    });
    $("#railFill").style.width = ((n - 1) / 3 * 100) + "%";
    $("#missionClock").textContent = n === 4 ? "LIFTOFF" : STAGE_CLOCK[n];
    $("#missionClock").style.color = n === 4 ? "var(--cyan)" : "";
    $("#statusText").textContent = STAGE_STATUS[n];
    $("#hero").style.display = n === 4 ? "none" : "";
    if (n === 2) { renderBlocks(); renderPrompt(); }
    if (n === 3) { $("#copyStatus").textContent = state.copied ? "COPIED TO CLIPBOARD" : "AWAITING TRANSFER"; updateChecks(); }
    if (n === 4) {
      $("#patchWrap").innerHTML = patchSVG();
      $("#patchTitle").textContent = PAYLOADS[state.payload].name + " is go.";
    }
    var top = $(".rail").getBoundingClientRect().top + window.scrollY - 70;
    window.scrollTo({ top: n === 1 ? 0 : Math.max(0, top), behavior: "smooth" });
  }

  var toastT;
  function toast(msg) {
    var t = $("#toast"); t.textContent = msg; t.classList.add("show");
    clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove("show"); }, 1800);
  }

  function tickMET() {
    var s = Math.floor((Date.now() - state.startedAt) / 1000);
    var hh = Math.floor(s / 3600), mm = Math.floor(s % 3600 / 60), ss = s % 60;
    var p2 = function (x) { return (x < 10 ? "0" : "") + x; };
    $("#met").textContent = p2(hh) + ":" + p2(mm) + ":" + p2(ss);
  }

  function init() {
    renderPayloads(); selectPayload(0); renderManifest();
    ["#f1", "#f2", "#f3"].forEach(function (s) { $(s).addEventListener("input", validate1); });
    $("#toStage2").addEventListener("click", function () {
      if (!validate1()) {
        toast("LOADING SAMPLE PAYLOAD"); loadPreset(0);
      }
      go(2);
    });
    $("#toStage3").addEventListener("click", function () { go(3); });
    $$("[data-back]").forEach(function (b) { b.addEventListener("click", function () { go(+b.dataset.back); }); });
    $("#copyBtn").addEventListener("click", copyPrompt);
    $("#simBtn").addEventListener("click", runSim);
    $$(".pf").forEach(function (b) { b.addEventListener("change", updateChecks); });
    $("#liftoffBtn").addEventListener("click", function () { if (!this.disabled) go(4); });
    $("#downloadBtn").addEventListener("click", downloadBlueprint);
    if (SITE_CONFIG.GUMROAD_URL) {
      var co = $("#gumroad-checkout"); co.href = SITE_CONFIG.GUMROAD_URL; co.target = "_blank"; co.rel = "noopener";
    } else {
      $("#gumroad-checkout").addEventListener("click", function (e) { e.preventDefault(); $("#checkoutModal").hidden = false; $("#closeModal").focus(); });
    }
    if (SITE_CONFIG.EMAIL_FORM_ENDPOINT) {
      $("#protoTag").hidden = true;
      $("#emailStatus").textContent = "No spam. Unsubscribe any time.";
    }
    $("#closeModal").addEventListener("click", function () { $("#checkoutModal").hidden = true; });
    $("#checkoutModal").addEventListener("click", function (e) { if (e.target === this) this.hidden = true; });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") $("#checkoutModal").hidden = true; });
    $("#emailForm").addEventListener("submit", function (e) {
      e.preventDefault();
      var v = $("#email").value.trim(), st = $("#emailStatus");
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) { st.textContent = "Enter a valid email address."; st.style.color = "var(--amber)"; return; }
      if (!SITE_CONFIG.EMAIL_FORM_ENDPOINT) {
        st.textContent = "Prototype: email captured locally only. Nothing was sent."; st.style.color = "var(--green)";
        toast("BRIEFING REQUEST LOGGED (PROTOTYPE)");
        return;
      }
      var ep = SITE_CONFIG.EMAIL_FORM_ENDPOINT, isFS = /formsubmit\.co/i.test(ep);
      var req = isFS
        ? { method: "POST", headers: { "Content-Type": "application/json", "Accept": "application/json" }, body: JSON.stringify({ email: v, source: "mission-00", payload: PAYLOADS[state.payload].id, _subject: SITE_CONFIG.BRAND_NAME + " · Mission 00 Briefing Request", _template: "table" }) }
        : (function () { var fd = new FormData(); fd.append("email", v); fd.append("source", "mission-00"); fd.append("payload", PAYLOADS[state.payload].id); return { method: "POST", body: fd, headers: { "Accept": "application/json" } }; })();
      st.textContent = "Sending..."; st.style.color = "var(--muted)";
      fetch(ep, req)
        .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json().catch(function () { return {}; }); })
        .then(function (d) { if (d && (d.success === false || d.success === "false")) throw new Error("rejected"); st.textContent = "Briefing on its way. Check your inbox."; st.style.color = "var(--green)"; toast("BRIEFING REQUEST SENT"); $("#email").value = ""; })
        .catch(function () { st.textContent = "Could not send. Please try again in a minute."; st.style.color = "var(--amber)"; });
    });
    $("#restartBtn").addEventListener("click", function () {
      state.blocks = { role: false, guard: false, tone: false, out: false };
      state.copied = false; state.simDone = false;
      $$(".pf").forEach(function (b) { b.checked = false; });
      $("#copyStatus").classList.remove("ok");
      $("#simView").innerHTML = '<span class="muted">// Press RUN to stream a preview.</span>';
      go(1);
    });
    setInterval(tickMET, 1000);
  }
  document.addEventListener("DOMContentLoaded", init);
})();
