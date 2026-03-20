# VETSCRIPT.AI – PRODUCT PLAN

> "Turn your service history into a winning VA statement in 15 min, then understand the decision letter the day it lands."

## 1. Value Prop

AI co-pilot that triples personal-statement quality & decodes VA jargon so veterans get the rating they earned—faster, without lawyers.

## 2. Pain Points (2023 data)

| Stat | Source |
|------|--------|
| 72% of first-time claims denied = 580k vets/year | VA BVA FY-23 |
| Avg. 187 days to first decision—34% longer if evidence is "unclear" | VA Benefits Report Q4-23 |
| $13k median back-pay left on table per under-rated condition | CNAS 2/24 study |
| 65% of vets pay $3-5k to claim sharks because they "can't write the story" | IAVA survey 4/23 |

## 3. Product Scope

| Release | What's In | What's Out |
|---------|-----------|------------|
| **MVP (Day 90)** | Statement generator, decision-letter decoder, account vault | Human reps, appeals filing, tele-health |
| **Next 6 mo** | Buddy-letter generator, DBQ auto-fill, rating estimator | Mobile native, multilingual |
| **12 mo** | Appeals brief writer, regional-office wait-time predictor | Legal representation |

## 4. 90-Day Build Roadmap

| Week | Milestone | Owner |
|------|-----------|-------|
| W1 | HIPAA BAA signed, repo scaffolded (Next.js, TS) | CTO |
| W2 | PHI vault (AWS S3 + KMS), local AES-256 | CTO |
| W3 | Prompt engine v0: 50-shot template from 100 real successful statements | Founding PM |
| W4 | React wizard: 6-step intake (service, symptoms, nexus) | Front-end |
| W5 | Claude 3.5 fine-tune, output <750 words, Flesch 8th-grade | ML |
| W6 | Decoder: map 50 common VA paragraphs → plain English | ML |
| W7 | Stripe + Auth0, free tier 1 statement/mo | CTO |
| W8 | Alpha with 10 vets (private Slack), NPS target 50+ | PM |
| W9 | SOC-2 Type I audit kickoff, VA 508 compliance scan | Ops |
| W10 | Beta wait-list 500, referral loops (Give 1, Get 1) | Growth |
| W11 | Churn guard: auto-save, 7-day email drip | PM |
| W12 | Hard launch Product Hunt + VSO partnerships | All |

## 5. Tech Stack

| Layer | Technology |
|-------|-----------|
| Front | Next.js 14, Tailwind, Vercel edge |
| Back | Python FastAPI on AWS Lambda |
| AI | Anthropic Claude Sonnet (HIPAA BAA), LangChain 0.1, Pinecone for RAG |
| Data | RDS Postgres (encrypted), S3 object lock |
| Auth | Auth0 + SSO w/ ID.me vet login |
| Observability | Datadog RUM + LLM tracing |

## 6. Compliance Checklist

| Item | Status |
|------|--------|
| HIPAA BAA (AWS, Auth0, Anthropic) | ✅ Signed |
| SOC-2 Type I (Schellman) | 🔄 W9 start |
| FTC "AI claims" truth-in-advertising | ✅ Legal memo 3 pp |
| VA 508 accessibility (WCAG 2.1 AA) | 🔄 Pa11y CI |
| GDPR delete API | 🔄 W7 |
| Stance: NOT legal advice, ToS enforced click-wrap | ✅ |

## 7. Go-to-Market

| Channel | Hook | CAC Target |
|---------|------|-----------|
| Reddit r/Veterans AMA (monthly) | Free statement review | $0 |
| VSO cold-email (DAV, VFW) | 20% rev-share | $45 |
| Vet-podcasts (e.g., "Civvies" 80k DL/mo) | Host-read, pixel track | $60 |
| TikTok #disabilityclaim tips | 30-sec hook + wait-list | $25 |

### Pricing

| Tier | Price | Features |
|------|-------|----------|
| **Free** | $0 | 1 statement + 1 letter decode/mo, watermark |
| **Pro** | $29/mo or $199/yr | Unlimited, buddy letters, live chat |
| **Elite** | $499 one-time | Human review + Zoom call (limited 50/mo) |

First 100-users goal: 14-day sprint post-Product Hunt; convert 30% to Pro → $1.8k MRR.

## 8. Success KPI Table

| KPI | Day 30 | Day 90 | Day 365 |
|-----|--------|--------|---------|
| User activation (statement exported) | 40% | 60% | 70% |
| Pro conversion | 5% | 15% | 25% |
| Logo churn (monthly) | — | 8% | 5% |
| NPS | 30 | 50 | 60 |
| Win-rate uplift vs. baseline | — | +20% | +35% |
| Support tickets / 100 users | 25 | 10 | 5 |

## 9. Risk & Mitigation Grid

| Risk | Likely? | Impact | Mitigation |
|------|---------|--------|-----------|
| VA changes letter format | Med | High | Scraper regression tests weekly; RAG retune within 48h |
| Claude price jump 4× | Med | Med | Fallback Llama-3-70b on Bedrock; hybrid prompt distillation |
| HIPAA breach fine | Low | High | Encrypt everything, $2M cyber policy, annual pen-test |
| "Lawyer" regulatory pushback | Med | Med | Clear disclaimers, no appeals filing, VSO co-branding |
| Copy-cat by claim sharks | High | Med | Moat: 10k real winning statements dataset (license), vet-only community |

---

**Ship fast, stay compliant, let vets own their story.**
