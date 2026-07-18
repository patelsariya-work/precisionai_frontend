# 🎯 AGILISIUM PANEL MASTER PACK
### Gaps & Strengtheners — Complements the Interview Bible (No Duplication)
**Candidate:** Sariya Patel | Builds on: PRECISIONAI_INTERVIEW_BIBLE.md + PART2.md

---

> [!IMPORTANT]
> This document covers ONLY what is NOT in the existing Bible files.
> Read both Bible parts FIRST. Then read this document.

---

# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
# PACK 1: THE 90-SECOND SELF-INTRODUCTION
# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

> [!CAUTION]
> This is the FIRST thing they hear. Practice until it feels natural, not memorized.

## The Script (Speak exactly this — timed at 75-90 seconds)

*"Good [morning/afternoon]. My name is Sariya Patel.*

*My background is in life sciences — I hold an M.Sc. in Microbiology and an Advanced Diploma in Bioinformatics. Over the last two years, I have been building the bridge between biological data and software engineering.*

*I work with Python, SQL, Linux, Nextflow, and Biopython. I have built ETL pipelines for genomic data, sequencing analysis workflows, and bioinformatics tools.*

*For this assignment, I built PrecisionAI — an AI-powered clinical decision support system that uses GPT-4o to provide personalized treatment recommendations based on a patient's genomic variants, biomarkers, and medical history.*

*What makes me different from a pure software engineer is that I actually understand the data I am processing. When the system flags a CYP2C19 mutation, I know what that means clinically — not just as a string in a database.*

*I am excited to join Agilisium because your work sits exactly at the intersection of life sciences and AI — which is where I want to build my career."*

---

**Timing:** 75 to 90 seconds. Not one word more.

**B.D.A. Memory Structure:**
```
B ── Biology  (MSc Microbiology + Diploma Bioinformatics)
D ── Data     (Python, SQL, ETL pipelines, genomic tools)
A ── AI       (PrecisionAI prototype + why it is different)
```

**Eye contact rule:** Look directly at the WEBCAM LENS — not at their face on screen.

---

# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
# PACK 2: CLICK-BY-CLICK LIVE DEMO SCRIPT
# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

> [!IMPORTANT]
> Practice this demo 5 times before the interview. Know what loads next.
> Never say "let me find it" — flow without hesitation.

## Pre-Demo Setup (30 minutes before interview)
```
□ Start frontend: cd frontend && npm run dev
□ Start backend (if needed): uvicorn main:app --reload --port 8000
□ Open browser: localhost:3000
□ Verify demo patients exist: PAT-DEMO001 and PAT-DEMO002
□ Run ONE test analysis on Rajesh — confirm it completes successfully
□ Close all other browser tabs
□ Turn on Do Not Disturb mode on computer and phone
□ Zoom browser to 125% so text is readable on their screen
```

---

## Screen 1 — Dashboard (open here when interview begins)

**What you say:**
> "This is the PrecisionAI dashboard. At a glance, you can see total patient count, risk distribution across low, moderate, high, and critical levels, and recent AI analysis activity. This gives a clinical team situational awareness across their entire patient population."

**Point to:** The risk distribution chart.

> "This chart is generated dynamically from all analysis results in the database. It updates as new analyses are completed."

---

## Screen 2 — Patient List

**Click:** Patients tab or sidebar

**What you say:**
> "Here are our demo patients. I have pre-loaded two realistic clinical scenarios. Let me start with Rajesh Kumar — a 58-year-old male with a complex cardiovascular and metabolic profile."

---

## Screen 3 — Rajesh Kumar Profile

**Click:** Rajesh Kumar

**What you say:**

**On biomarkers:**
> "His HbA1c is 8.9 percent. Normal target for a diabetic patient is below 7 percent — so his diabetes is poorly controlled. LDL cholesterol is 142 milligrams per deciliter — significantly above the cardiovascular target of 100. eGFR is 52 — indicating early chronic kidney disease. Each of these independently increases risk. Together, they compound it."

**On genomic variants:**
> "This is the most important part. Rajesh has a CYP2C19 star-2/star-2 genotype. CYP2C19 is the liver enzyme that activates clopidogrel — a standard heart medication. With this genotype, he is a poor metabolizer. Clopidogrel will not work for him. If his previous doctor prescribed it without knowing this, it would fail silently — offering no antiplatelet protection while he believes he is protected."

**[Pause 2 seconds. Let this land.]**

---

## Screen 4 — Run AI Analysis

**Click:** AI Analysis button or tab

**Fill the form:**
- Chief complaint: *"Chest tightness, inadequate current antiplatelet therapy"*
- Urgency: *Routine*

**Click:** Run Analysis

**While loading, say:**
> "The system is now sending Rajesh's complete profile — all biomarkers, genomic variants, and medications — to GPT-4o. The prompt is engineered with temperature 0.2 for near-deterministic clinical output, and the AI is constrained to return a specific JSON schema. This takes 3 to 5 seconds."

---

## Screen 5 — Tab 1: Treatment Recommendations

**What you say:**
> "Recommendations are ranked by clinical priority. Notice the first recommendation: the AI has correctly identified that Rajesh should NOT receive clopidogrel, and instead recommends ticagrelor — an alternative that does not require CYP2C19 activation. Confidence score 94 percent. Evidence level A — backed by multiple randomized controlled trials, specifically the PLATO trial published in the New England Journal of Medicine."

**Key line:**
> "The AI matched the exact clinical guidance from the CPIC pharmacogenomics consortium without me telling it to. It derived this purely from the genomic variant in the patient profile."

---

## Screen 6 — Tab 2: Drug Interactions

**What you say:**
> "This tab shows all detected drug-drug interactions across Rajesh's current medications. Each is color-coded by severity. You can see the mechanism, the clinical effect, and the management recommendation."

---

## Screen 7 — Tab 3: Explainable AI

**What you say:**
> "This is the explainability panel — what separates PrecisionAI from a black-box AI system. Every factor that influenced the recommendation is listed with its weight. The CYP2C19 genotype has the highest weight. HbA1c is the second contributor. A clinician can agree with the reasoning or override it — with full understanding of what drove the decision."

---

## Screen 8 — Tab 4: Clinical Evidence

**What you say:**
> "Every recommendation is grounded in real landmark clinical trials. The PLATO trial is cited here — a randomized controlled trial showing ticagrelor outperforms clopidogrel regardless of CYP2C19 status. These are not hallucinated citations. They are real, verifiable publications."

---

## Screen 9 — Priya Sharma (30-second mention)

**Click:** Back to patients → Priya Sharma

**What you say:**
> "For contrast — Priya Sharma, 42, Stage 2 Breast Cancer with a pathogenic BRCA1 mutation. The AI correctly identifies her as a candidate for PARP inhibitor therapy — Olaparib — based on the OlympiAD trial. A completely different clinical domain, demonstrating the system's versatility across oncology and cardiovascular medicine."

---

## Demo Closing Line

> "That is the demonstration. The full pipeline runs in under 8 seconds and produces clinically grounded, explainable, evidence-backed recommendations. I am happy to answer any questions about the implementation or the clinical logic."

---

# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
# PACK 3: BEHAVIORAL / HR ROUND Q&A
# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

> [!NOTE]
> HR round comes AFTER the panel. Use S.T.A.R.: Situation, Task, Action, Result.

---

**HR Q1: "Tell me about yourself."**
Use the 90-second B.D.A. script from Pack 1.

---

**HR Q2: "Why do you want to work at Agilisium?"**

> "Agilisium sits at a very specific intersection I care deeply about — life sciences data and artificial intelligence. My biology background gave me the domain knowledge. My self-learning in Python, SQL, and AI gave me the tools. Your Context AI platform is exactly where I want to apply both.
>
> When I read about Agilisium's work in healthcare AI and precision medicine, I saw an organization that values exactly what I have been building toward. PrecisionAI was my attempt to demonstrate I can contribute from day one — not just as a developer, but as someone who understands the clinical meaning of the data."

---

**HR Q3: "What is your greatest strength?"**

> "Domain-technical bridging. I can sit with a biologist and understand why a BRCA1 mutation matters clinically. Then sit with an engineer and implement the correct data model to represent it. Most people are strong on one side. I have invested in both — and PrecisionAI is the evidence."

---

**HR Q4: "What is your greatest weakness?"**

> "Spoken English under pressure. I understand concepts deeply and I am strong in written communication. When nervous, I sometimes struggle to express complex ideas as fluently as I would like. I have been actively working on this — practicing explanations out loud, using structured frameworks before speaking. I have improved significantly over the last six months, and this interview is part of that practice."

**Why this works:** Honest. Not a core skill weakness. Shows self-awareness and active improvement.

---

**HR Q5: "Why should we hire you?"**

> "Three reasons. First — I built a working AI clinical system in 48 hours, demonstrating speed and capability. Second — I understand the biology behind the data I process — that is rare in a data engineering role. Third — I am at the start of my career, meaning I am trainable, motivated, and I will grow with Agilisium. You are not hiring someone stuck in old habits — you are hiring someone who will absorb your best practices from day one."

---

**HR Q6: "What are your salary expectations?"**

> "I have researched the market rate for a Data Engineer Trainee with my background. I am targeting a range of [X to Y lakhs per annum]. I am open to discussing this — I am more focused on joining the right organization where I can grow rapidly. Could you share the budgeted range for this role?"

**Tactic:** Give a range, not a fixed number. Then redirect to ask their range.

---

**HR Q7: "Where do you see yourself in 5 years?"**

> "In 5 years, I want to be a senior AI or data engineer specializing in healthcare and life sciences. I want to have shipped real production systems that doctors or researchers actually use — systems that improve outcomes. Agilisium has the client exposure, technical mentorship, and domain-specific projects to get me there."

---

**HR Q8: "What do you know about Agilisium?"**

> "Agilisium is a data and AI services company headquartered in Chennai with US offices in Atlanta and New Jersey. Founded in 2013. They specialize in data engineering, analytics, and AI — particularly for life sciences, healthcare, and pharma clients. Their Context AI platform integrates AI with enterprise workflows. They are recognized partners of Databricks, AWS, and Microsoft. Their work in clinical data, regulatory compliance, and genomic platforms is directly aligned with my background."

---

**HR Q9: "Tell me about a challenge you overcame."**

> "The hardest challenge in PrecisionAI was getting the AI to produce consistent, clinically reliable output. Early on, GPT-4o returned different JSON schemas on different runs — missing fields, wrong types. The pipeline crashed.
>
> I solved it in three layers: one, I embedded the exact JSON schema in the prompt — giving the AI a form to fill. Two, I enabled JSON mode, forcing valid JSON output. Three, I added Pydantic validation as a final safety net.
>
> The result: a pipeline that went from crashing 30 percent of the time to working reliably on every run. That taught me to design for failure from the beginning — not as an afterthought."

---

# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
# PACK 4: QUESTIONS TO ASK THE PANEL
# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

## Strong Questions (Use 2 of these)

**For Technical Panel:**

1. *"How does Agilisium's Context AI platform currently handle FHIR-based genomic or biomarker data ingestion from hospital EHR systems?"*

2. *"In production clinical AI at Agilisium, is LLM-based explainability considered sufficient or do clients require validated statistical XAI methods like SHAP?"*

3. *"What does onboarding look like for a Data Engineer Trainee? How quickly would I contribute to live client projects?"*

**For HR Round:**

4. *"What do the highest-performing people at Agilisium have in common?"*

5. *"What does success look like for a trainee in their first 90 days?"*

## Questions NOT to Ask (Early Rounds)
- Working hours or leave policy
- Permanency of role
- Salary decisions
- "When will you decide?"

---

# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
# PACK 5: DELIVERY & ONLINE PANEL COACHING
# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

## Eye Contact Rule
```
WRONG: Looking at their face on screen
RIGHT: Looking at the WEBCAM LENS (small dot, top center of laptop)

Look at WEBCAM when making key statements.
Look at SCREEN when listening.
```

## Pace Control
```
When nervous, you speak 30% too fast.
Deliberately slow down.

After every key statement — PAUSE 1 second.

Example:
"The CYP2C19 mutation means clopidogrel will not work."
[PAUSE]
"So the AI correctly recommends ticagrelor instead."
[PAUSE]

Pausing = confidence. Rushing = nervousness.
```

## The "I Don't Know" Protocol

Never say "I don't know" and stop. Use one of these:

**Option A (partial knowledge):**
> "My understanding is [partial answer]. I would verify the specifics, but the principle I would apply is [reasoning]."

**Option B (genuinely don't know):**
> "I have not worked with that specifically. Based on [adjacent concept], my approach would be [reasoned answer]. Is that the direction you were thinking?"

**Option C (honest + plan):**
> "I do not have direct experience there. I know [adjacent thing], and I would prioritize learning [missing piece] as first on the job."

## Handling Technical Failures

**App crashes:** 
> "Let me restart the server quickly. While it loads — let me walk you through the architecture, which may actually be more useful than the demo."

**Screen share freezes:**
> "My screen share may have frozen. Can you still see it? Let me restart the share."

**Internet drops:**
> Type in chat: "Audio dropped. Rejoining now."

**Golden rule:** Technical issues happen. How you handle them reveals your character more than the demo.

---

# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
# PACK 6: STRESS & BLANK-OUT PROTOCOLS
# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

## The 5-Second Reset

1. Stop. Do not keep talking randomly.
2. Say: *"Let me think about that for a moment."*
3. Take one slow breath.
4. Start with: *"So the core idea here is..."*
5. Build from the simplest thing you know about the topic.

## Emergency Anchors (when totally blank)

| Anchor | Line to Say |
|---|---|
| **A** | "What I built this for is..." → return to problem statement |
| **B** | "The way I implemented this is..." → describe your actual code |
| **C** | "In production, I would..." → pivot to improvements |
| **D** | "The key thing I learned building this was..." → personal story |

## Panic Signs and Controls

| You notice | Do this |
|---|---|
| Speaking too fast | Put one hand flat on the table — feel grounded |
| Voice going high | Consciously lower your chin slightly |
| Losing train of thought | Say "To summarize what I said so far..." |
| Over-explaining | Stop after 3 sentences. Ask: "Does that answer your question?" |
| Forgetting a term | Describe it without the word — "The mechanism that handles..." |

---

# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
# PACK 7: AGILISIUM COMPANY KNOWLEDGE CARD
# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

| Fact | Detail |
|---|---|
| **Founded** | 2013 |
| **HQ** | Chennai, India |
| **US Offices** | Atlanta, New Jersey |
| **Employees** | ~3,000+ |
| **Specialization** | Data engineering, analytics, AI/ML |
| **Industry Focus** | Healthcare, Pharma, Life Sciences |
| **Key Platform** | Context AI |
| **Cloud Partners** | Databricks, AWS, Microsoft Azure |

**Your answer when asked:**
> "Agilisium is a data and AI services company headquartered in Chennai, founded in 2013. They specialize in data engineering and AI — especially for pharma and healthcare clients. Their Context AI platform integrates enterprise AI workflows. They partner with Databricks, AWS, and Microsoft. Their focus on clinical data and genomic platforms maps directly to my background."

---

# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
# PACK 8: ADVANCED HOSTILE PANEL SIMULATION
# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

> [!CAUTION]
> Harder than the real interview. If you handle these, you are over-prepared.

---

**Attack:** *"You just used GPT-4o. You did not build any AI yourself. What is your real technical contribution?"*

**Answer:**
> "GPT-4o is a foundation model — similar to how PostgreSQL is a database engine. No one builds a database engine from scratch in production. My contribution is the clinical AI system around it: the prompt engineering framework that extracts structured clinical reasoning, the schema-constrained output system that makes AI responses Pydantic-validated and machine-parseable, the asynchronous API pipeline, the pharmacogenomics data model, and the explainability layer. The LLM is the reasoning engine. The intelligence layer I architected around it is the product."

---

**Attack:** *"SQLite and localhost. This is a toy. How does this translate to enterprise healthcare?"*

**Answer:**
> "The prototype is deliberately production-extensible. SQLAlchemy means PostgreSQL migration is one line. The REST API can accept FHIR resources with an adapter. The modular architecture — separate ai_service, models, database, routes — means each layer scales independently. The enterprise gaps I acknowledge: authentication, HIPAA compliance, clinical validation. But the clinical AI reasoning pipeline, genomic data model, and explainability framework are fully production-relevant architecture decisions. A prototype proving the concept is exactly what the assignment asked for."

---

**Attack:** *"Your explainability weights — GPT-4o just made those numbers up. How is that real explainability?"*

**Answer:**
> "That is a valid and important challenge. In this prototype, weights are GPT-4o's reasoned assessment — directionally correct but not statistically validated. True production XAI would require a validated model — for example, a gradient-boosted risk scorer with SHAP values for each input feature — giving mathematically grounded, auditable weights. This prototype demonstrates explainability-as-a-design-principle. The production path is established statistical XAI methods. I chose the prototype approach for speed while preserving the concept."

---

**Attack:** *"Temperature 0.2 — explain what happens at 0 and at 0.5 exactly."*

**Answer:**
> "Temperature 0 produces fully deterministic output — the model always picks the highest-probability next token. Same input, identical output every time. Sounds ideal, but for edge-case patients with unusual combinations of conditions, it can fail to generate nuanced reasoning. Temperature 0.2 allows just enough variation to handle diverse clinical scenarios while remaining near-deterministic. Temperature 0.5 introduces meaningful variation — the model might generate different explanations for the same patient on different runs — which is unacceptable for clinical AI where consistency is a safety requirement. The optimal range for clinical AI is 0.1 to 0.3."

---

**Attack:** *"Give me a patient scenario right now — not your demo patients. Can you run it?"*

**Answer:**
> "Yes — I can create any patient profile via the POST /patients endpoint. The system is not hardcoded to the two demo patients. What scenario would you like to test? I can create the patient in the Swagger UI at localhost:8000/docs or directly through the app — whichever you prefer."

[Then actually do it — use Swagger UI to POST a new patient and run analysis.]

---

# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
# PACK 9: PRE-INTERVIEW 30-MINUTE CHECKLIST
# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

## T-60 Minutes

```
□ Read LAST_MINUTE_REVISION_SHEET.md
□ Read Pareto 20 Points from Bible Part 2
□ Read this document's Pack 12 (Quick Reference Card)
□ Eat something light
□ Drink water
```

## T-30 Minutes

```
□ Open localhost:3000 — verify app is running
□ Open localhost:8000/docs — verify backend is running
□ Confirm PAT-DEMO001 (Rajesh) and PAT-DEMO002 (Priya) exist
□ Run ONE test analysis on Rajesh — verify it completes in <10 sec
□ Close all other browser tabs
□ Set computer and phone to Do Not Disturb
□ Adjust webcam — face centered, eye level, slight upward angle
□ Check lighting — light source in FRONT of face (not behind)
□ Check background — clean, minimal, professional
□ Test microphone
□ Have this document on second monitor or phone (out of frame)
```

## T-10 Minutes

```
□ Take 3 slow deep breaths (4 seconds in, hold 4, out 4)
□ Say your 90-second intro OUT LOUD once
□ Say the closing line once: "Biology plus engineering is PrecisionAI..."
□ Remind yourself: You built this. You know every line.
□ Join the meeting link 5 minutes early
```

## Emergency Backup Plan

```
If localhost:3000 fails: Use localhost:8000/docs (Swagger UI)
If both fail: Describe the architecture from the Bible verbally
If internet drops: Have screenshots on desktop — taken in advance
```

---

# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
# PACK 10: POST-INTERVIEW THANK YOU EMAIL
# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

**Send within 2 hours of the interview ending.**

---

**Subject:** Thank You — PrecisionAI Panel | Sariya Patel

**Body:**

Dear [Name / Yadav Sir],

Thank you for taking the time to review PrecisionAI and for the discussion during today's panel presentation.

I particularly appreciated [mention ONE specific thing from the conversation — proves you were listening]:
- the question about FHIR integration in real hospital systems
- the discussion about XAI weight validation beyond LLM outputs
- the challenge about scaling beyond SQLite to enterprise infrastructure

These are exactly the production considerations I am eager to work through at Agilisium. The conversation reinforced my belief that this role is the right fit for my background in life sciences and my technical skills in AI and data engineering.

I am excited about the possibility of contributing to Agilisium's healthcare AI work. Please feel free to reach out if you would like any further information or a deeper walkthrough of any aspect of the prototype.

Thank you again for this opportunity.

Warm regards,
Sariya Patel
[Mobile]
[LinkedIn]

---

**Why it works:**
- Short — busy interviewers appreciate brevity
- Specific reference proves genuine engagement
- Offering follow-up walkthrough clears any remaining doubts
- Confident tone — not desperate

---

# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
# PACK 11: CLOSING LINES THAT WIN
# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

## Primary Closing (after all questions done)

> "I want to leave you with one thought. Most data engineers understand how to process data. Most bioinformaticians understand the biology. PrecisionAI is my evidence that I can do both — design a clinically meaningful AI system AND build the engineering to make it real. I am ready to bring that to Agilisium from day one. Thank you."

## Short Alternative

> "Thank you. PrecisionAI is my evidence that life sciences domain knowledge and modern AI engineering can produce something genuinely useful. I am excited about doing this at production scale here."

## When They Ask "Any Final Questions?"

Never say "No, I think everything is covered."

Say:
> "Yes — one question. What does success look like for a Data Engineer Trainee in their first 90 days at Agilisium?"

**Why this question is perfect:**
- Shows you think about outcomes, not just getting the job
- Their answer tells you exactly what they value
- Leaves them mentally placing you in the role

---

# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
# PACK 12: MASTER QUICK REFERENCE CARD
# (Read this 5 minutes before interview)
# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

```
┌─────────────────────────────────────────────────────────────┐
│              AGILISIUM PANEL — FINAL CARD                   │
├─────────────────────────────────────────────────────────────┤
│  INTRO:  B.D.A. → 90 sec → look at WEBCAM LENS             │
│                                                             │
│  DEMO ORDER:                                                │
│  Dashboard → Rajesh profile → Biomarkers → Genomics →      │
│  Run Analysis → Tab1 Recommendations → Tab2 Interactions → │
│  Tab3 Explainability → Tab4 Evidence → Priya (30 sec)      │
│                                                             │
│  RAJESH:                                                    │
│  CYP2C19 *2/*2 = poor metabolizer of clopidogrel           │
│  AI recommends: ticagrelor (PLATO trial, Level A evidence)  │
│  Biomarkers: HbA1c 8.9%, LDL 142, eGFR 52                  │
│                                                             │
│  PRIYA:                                                     │
│  BRCA1 c.5266dupC = pathogenic → Olaparib (PARP inhibitor) │
│  PIK3CA H1047R → alpelisib consideration                   │
│  OlympiAD trial cited                                       │
│                                                             │
│  TECH:   Next.js + FastAPI + GPT-4o + SQLite + Pydantic    │
│  AI CFG: temp=0.2, JSON mode, 4000 tokens, async await     │
│  FILES:  main.py / ai_service.py / models.py / database.py │
│  APIs:   /health /dashboard /patients /analysis /seed-demo │
│                                                             │
│  KNOWN WEAKNESSES (say proactively, shows maturity):        │
│  No auth, SQLite, no cache, no retry, no rate limit        │
│  All are acceptable prototype trade-offs                    │
│                                                             │
│  VIBE CODING: "I architected. AI helped implement syntax." │
│  BIOLOGY EDGE: "I know what CYP2C19 means, not just        │
│                 how to store it."                           │
│                                                             │
│  CLOSING: "Biology + Engineering = PrecisionAI.            │
│            Ready from day one at Agilisium."               │
└─────────────────────────────────────────────────────────────┘
```

---

> [!TIP]
> You have the knowledge. You have the project. You have the scripts.
> The only remaining variable is delivery.
> Practice the demo 5 times. Say the intro out loud 3 times tonight.
> You will be ready.
