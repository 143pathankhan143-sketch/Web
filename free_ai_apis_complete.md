# Free AI APIs, Models & Platforms — Complete Verified Guide (December 2026)

**Last checked:** 8 December 2026 (research verified against provider docs and multiple independent trackers)
**Scope:** text/reasoning/coding LLM APIs, image/audio generation APIs, coding-agent platforms — with focus on **no credit card / no payment method** options.
**Budget assumption:** ₹0.

> **Note:** Free quotas, model availability, context windows, aur rate limits frequently change hote hain. Har entry ke saath "verified" date di hai; use karne se pehle provider ki official page zaroor check karein. Jahan provider quota publish nahi karta, wahan humne guess nahi kiya — "not published" likha hai.

---

## 0. Pehle ye samjho: 4 alag cheezein

1. **Context window** = ek request mein model kitne tokens saath padh sakta hai. Ye free monthly quota **nahi** hai.
2. **TPD / daily tokens** = ek din mein total input+output tokens ki limit (agar provider publish karta hai).
3. **RPM / RPD / TPM / TPD** = requests per minute / per day, tokens per minute / per day. 1 request mein bahut tokens ho sakte hain — request limit aur token limit alag hoti hain.
4. **Free chat app ≠ free API.** ChatGPT, Claude, DeepSeek ki website free ho sakti hai, unka developer API paid.

**Teen tarah ke "free" hote hain — inhe mix mat karo:**

| Type | Kya hai | Example |
| --- | --- | --- |
| **Standing free tier** | Hamesha chalne wala, renewable quota, $0, no card | Gemini Free Tier, Groq, OpenRouter `:free` |
| **Trial credits** | Ek baar milne wale credits, expire hote hain | Cerebras $5 (30 din), Stability 25 credits |
| **Card-gated "free"** | Card lagana hi padega tabhi milega | Cerebras ab, Experiential Labs ($1 verify) |

---

## ⚠️ 1. 2026 ke bade badlav (purani guides galat hain)

Ye sab 2026 mein badal chuka hai — **ager kisi purani list mein ye free likha hai, wo ab galat hai:**

| Provider | Pehle (galat ab) | Ab (verified Dec 2026) |
| --- | --- | --- |
| **GitHub Models** | Free API: GPT-4o, Claude, Llama (15 RPM) | ❌ **Band ho gaya — 30 July 2026 ko retire.** Playground, inference API, sab kuch. Koi bhi code jo ishe call kare, fail karega |
| **Cerebras** | Free ~1M tokens/day, no card | ❌ **Free tier khatam (16 July 2026).** Ab $5 one-time trial credit — **verified payment method (card) zaroori**, 30 din mein expire |
| **Chutes.ai** | 2 free models | ❌ Free tier band — ab paid only |
| **Kimi / Moonshot API** | Free tier | ❌ Ab minimum **$1 recharge** chahiye tabhi pehli call jaaye |
| **Together AI (FLUX.1 schnell)** | Free image endpoint | ❌ Pricing page se hataya |
| **Gemini 2.5 Pro / 2.5 Flash** | Free ke liye best | ⚠️ **Deprecated — 1 Dec 2026 se** `gemini-2.5-pro` → `gemini-3.8-flash` par auto-route, `gemini-2.5-flash` → `gemini-3.5-flash-lite`. Purane tutorials galat hain |
| **Gemini 4 (Carbon/Argon/Neon)** | — | ❌ **Free tier nahi.** Sirf **Gemini 4 Hydrogen** free hai |
| **Pollinations** | Bina key ke unlimited | ⚠️ Ab key chahiye (Quest Pollen system) + ek limited keyless "Classic" API bacha hai |

---

## 2. Top picks — standing free tiers, NO credit card

Ye sabse bharosemand options hain: $0, payment method nahi chahiye, renewable quota.

### 2.1 Google AI Studio / Gemini API — best all-rounder 🔝

- **Card:** No. **OpenAI-compatible endpoint:** `https://generativelanguage.googleapis.com/v1beta/openai/`
- **Free models (verified Nov–Dec 2026 pricing page):**

| Model | Model ID | Status |
| --- | --- | --- |
| Gemini 4 Hydrogen | `gemini-4-hydrogen` | ✅ Free — entry Gemini 4 model, AI Studio ka free default |
| Gemini 3.8 Flash | `gemini-3.8-flash` | ✅ Free — current stable Flash (new projects ke liye recommended) |
| Gemini 3.6 Flash | `gemini-3.6-flash` | ✅ Free — previous-gen Flash |
| Gemini 3.5 Flash-Lite | `gemini-3.5-flash-lite` | ✅ Free — cheap high-volume |
| Gemini 3.1 Flash-Lite | `gemini-3.1-flash-lite` | ✅ Free — cheap high-volume |
| Gemini 3 Flash Preview | `gemini-3-flash-preview` | ⚠️ Free but preview — long-term ke liye mat chuno |
| Gemma 4 | `gemma-4-31b-it`, `gemma-4-26b-a4b-it` | ✅ Free-only open models |
| Embeddings, Flash TTS, Transcribe, Live | various | ✅ Free |

  **Not free:** Gemini 4 Carbon, Gemini 4 Argon, Gemini 4 Neon, Gemini 3.1 Pro Preview, saare Nano Banana image models, Veo (video), Lyria (music), Omni Flash.

- **Limits:** Google per-model numbers publish **nahi** karta — AI Studio ke rate-limit page (`aistudio.google.com/rate-limit`) par project ke hisaab se dikhte hain. Third-party observations (Sep–Oct 2026): Flash ≈ **5 RPM / 20 RPD**, Flash-Lite ≈ **15 RPM / 500 RPD**, TPM ≈ 250,000. **Limits per PROJECT hoti hain, per key nahi** — ek project mein 5 keys banane se quota 5× nahi hoga. RPD midnight **Pacific Time** par reset hota hai.
- **Context:** Flash family ≈ 1M input tokens (65,536 max output on 3.8 Flash).
- **⚠️ Privacy:** free-tier prompts/outputs Google products improve karne ke liye use ho sakte hain (**EU/UK/EEA ke bahar**). Customer data, passwords, API keys, confidential source code free tier par mat bhejo.
- **Gotcha:** billing account link karte hi paid tier par chala jaata hai — free project ko billing se door rakho.
- Link: https://aistudio.google.com/ • https://ai.google.dev/gemini-api/docs/rate-limits

### 2.2 Groq — fastest inference 🔝

- **Card:** No. **OpenAI-compatible:** `https://api.groq.com/openai/v1`
- **Free limits (official rate-limits page, verified Nov 2026):**

| Model | RPM | RPD | TPM | TPD | Context |
| --- | ---: | ---: | ---: | ---: | ---: |
| `openai/gpt-oss-120b` | 30 | 1,000 | 8,000 | 200,000 | 131,072 |
| `openai/gpt-oss-20b` | 30 | 1,000 | 8,000 | 200,000 | 131,072 |
| `qwen/qwen3.8-27b` | 30 | 1,000 | 8,000 | 200,000 | 131,072 |
| `whisper-large-v3` (STT) | 20 | 2,000 | — | — | — |

- Llama / Mixtral / Whisper family bhi free tier par available (model-wise limits alag).
- **Training on your data:** No (per Groq privacy/service terms).
- Card sirf tab chahiye jab Developer tier par upgrade karna ho.
- Link: https://console.groq.com/ • https://console.groq.com/docs/rate-limits

### 2.3 OpenRouter — ek key, bahut saare free models 🔝

- **Card:** No. **OpenAI-compatible:** `https://openrouter.ai/api/v1`
- **Rule:** model ID jiske end mein `:free` hai — wo free. Saath mein `openrouter/free` auto-routing alias bhi hai.
- **Limits:** **20 RPM, 50 RPD** (default). Kabhi bhi $10 credits kharid lo (ek baar) to **1,000 RPD** — lekin wo zero-spend approach nahi.
- **Catalogue:** ~16–19 free models ka rotating set — typically Gemma 4, Nemotron 3 Super/Ultra, DeepSeek, Qwen, GLM, Poolside Laguna, inclusionAI Ling, cohere/north-mini-code etc. List `https://openrouter.ai/models?max_price=0` par live dekho.
- **Catch:** har `:free` model kisi upstream provider par chalta hai — busy ho to 429 aayega chahe aapne 1 hi request bheji ho. Training policy model par depend karti hai.
- Link: https://openrouter.ai/docs/api-reference/limits

### 2.4 Cloudflare Workers AI

- **Card:** No. **Free:** **10,000 Neurons/day** (≈ 300,000 neurons/month), har plan par, 00:00 UTC par reset. Free plan par quota khatam to request fail (surprise bill nahi).
- **Neurons = compute unit, tokens nahi** — har model alag neurons burn karta hai.
- **Models:** Qwen3.8 27B, gpt-oss-120b, GLM 4.7 Flash, Gemma 4 26B A4B, Llama, Kimi K2.5, Stable Diffusion / FLUX image models, embeddings (bge-large-en-v1.5), ASR/translation.
- **Rate:** default text gen ~300 req/min (kuch models ke liye billing method chahiye hota hai — naye/limited models ko paid flag milta hai).
- OpenAI-compatible endpoint available.
- Link: https://developers.cloudflare.com/workers-ai/

### 2.5 NVIDIA NIM / API Catalog (build.nvidia.com)

- **Card:** Not required (account + NVIDIA Developer Program join karo; kuch jagah phone verify). 
- **Free:** models par **"Free Endpoint"** tag — up to ~40 RPM (per model, publish nahi hota; account dashboard mein dikhta hai).
- **Catalogue (~80 hosted models):** DeepSeek V4 Pro/Flash, Kimi K3, MiniMax M3/M3.1 Flash, Nemotron 3 Ultra / 3.5, GLM-5.3 Flash, Gemma 4 31B IT, Poolside Laguna, Qwen etc.
- **OpenAI-compatible:** `https://integrate.api.nvidia.com/v1`
- **Catch:** "prototyping, research, development and testing only" — production ke liye NVIDIA AI Enterprise license. Kuch models extra registration maangte hain; exact model test karke hi plan banao.
- Link: https://build.nvidia.com/

### 2.6 SambaNova Cloud

- **Card:** No — **free tier tab lagta hai jab account par koi payment method linked na ho.**
- **Free limits (official rate-limit docs, verified 1 Dec 2026):** **20 RPM, 20 RPD, 200,000 TPD per model** — Meta-Llama-3.3-70B-Instruct, gpt-oss-120b, DeepSeek-V3.2, gemma-4-31B-it etc.
- **Gotcha:** plans page ka wording alag dikhta hai ("add payment method…") — docs ke free-tier table par bharosa karo, aur card kabhi mat add karo agar free hi chahiye.
- **OpenAI-compatible:** `https://api.sambanova.ai/v1`
- Link: https://docs.sambanova.ai/docs/en/models/rate-limits

### 2.7 Mistral — "Free mode" (⚠️ docs conflict, verify yourself)

- **Card:** No for signup/phone verify. **OpenAI-compatible:** `https://api.mistral.ai/v1`
- **Status (Dec 2026):** har naya account **Free mode** mein start hota hai. Studio quickstart kehta hai *"API access is enabled by default with no credit card required. Usage and rate limits apply."* — **lekin** Mistral ke admin billing docs kehte hain Free mode par API calls **HTTP 402** deti hain jab tak pay-as-you-go enable na ho.
- **Reality check:** apne account ke **Admin Panel → API → Limits** page par hi actual numbers dikhte hain (RPS, tokens/min, tokens/month). Public numbers publish nahi hote. Ek phone number ek hi plan hold kar sakta hai.
- **⚠️ Privacy:** Free mode ke inputs/outputs **default par training ke liye use** ho sakte hain — Admin panel se opt-out karo, private data mat bhejo.
- **Verdict:** signup karke ek test call karo; agar 402 aaye to free API nahi hai. Free-tier ko "verify karke hi use karo".
- Link: https://docs.mistral.ai/admin/billing-usage/usage-limits

### 2.8 Z.ai / Zhipu (GLM Flash models)

- **Card:** Not stated. **Free:** GLM-4.7-Flash, GLM-4.5-Flash, GLM-4.6V-Flash (vision) input+output $0 listed.
- **Limits:** publish nahi hain — rate/account par depend. **Free Flash model IDs ka dhyan rakho** (paid `FlashX`/flagship variants se confuse mat karo).
- Treat as "try karke dekho", plan-of-record mat banao.
- Link: https://z.ai/ • https://docs.z.ai/

### 2.9 Cohere — trial key (eval only)

- **Card:** No (signup par trial key banti hai).
- **Limits:** **1,000 API calls/month total**, Chat **20 req/min**, embed 2,000 inputs/min, rerank 10 req/min.
- **Models:** saare Cohere models trial key par — Command A / A / Reasoning / Vision / Translate, Command R+/R, North Mini Code, Aya, embeddings, rerank.
- **OpenAI-compatible:** `https://api.cohere.com/compatibility/v1`
- **Catch:** trial keys **production/commercial use ke liye allowed nahi** — evaluation/prototyping tak hi. Non-commercial.
- Link: https://dashboard.cohere.com/ • https://docs.cohere.com/docs/rate-limits

---

## 3. Gateways & routers (ek key se bahut saare free models)

| Provider | Free offer | Card | Notes (verified Nov–Dec 2026) |
| --- | --- | --- | --- |
| **Requesty** | $0 par tagged free models: **200 RPD, 20 RPM** (org-wide) | No | Paid orgs ko 1,000/day. OpenAI-compatible gateway |
| **Kilo Gateway** | `:free` models + `kilo-auto/free` router: **200 req/hour per IP** (account bina bhi chal sakta hai) | No | Upstream rate limits alag se lagte hain; partner endpoints prompts retain kar sakte hain — confidential mat bhejo |
| **OpenCode Zen** | ~9–13 curated free models (DeepSeek V4 Flash Free, MiMo-V2.5 Free, Nemotron 3 Ultra Free, Qwen 3.6 Plus Free, MiniMax M3 Free, North Mini Code Free…) | No | Docs free models ko "limited-time" mark karte hain; OpenCode agent ke saath built-in |
| **OrcaRouter** | 4 free models (DeepSeek V4 Pro/Flash, Qwen3.8 27B, Tencent Hy3) + `orcarouter/free` alias | No | OpenAI-, Anthropic- aur Gemini-compatible endpoints; no trial expiry |
| **BazaarLink** | `auto:free` routing: **10 RPM, ~130 RPD** | No | OpenAI-compatible, no trial expiry |
| **AnyAPI** | 15 free models: **100K tokens/day** | No | 400+ models catalogue, OpenAI-compatible |
| **Free.ai** | 400+ tools: **30K tokens/day + 1,000 req/month (60 RPM)** | No | Chat, image, video, music, voice, OCR — self-hosted models |
| **LLM7.io** | **~1M tokens/day** (input+output combined) | No | Full quota ke liye free token chahiye; prototyping tak hi |
| **MegaNova AI** | Tier 1: **50 RPD per model**, 60 RPM, 200K tokens/min | No | Mistral Small 3.2, Qwen3 embeddings, BGE reranker, community fine-tunes |
| **Plugsky** | **30 RPM, 500 RPD** (2 Nov 2026 ke baad bane accounts: ~100 RPD) | No | 2 API keys; apni free models (plugsky-micro/lite) |
| **Synap (Linkrra)** | `qwen3-coder-30b`: pehle 7 din **100K tokens / 50 RPD**, phir **50K tokens / 10 RPD** | No | 4K output cap; Google account/email + IP se ek allowance |
| **Aion Labs** | Daily free credit allowance (amount publish nahi) | No | Aion 2.0 / 3.0 Mini / 3.5 Mini models |
| **NLP Cloud** | Free plan ($0): bahut limited throughput, 2 parallel requests | No | gpt-oss-120b, fine-tuned LLaMA 3.3, ChatDolphin |

---

## 4. Regional platforms (China/global — no card, lekin gotchas)

| Provider | Free offer | Card |⚠️ Gotcha |
| --- | --- | --- | --- |
| **Alibaba Cloud Model Studio (DashScope ka naya naam — Bailian)** | New-user free quota: **~1M tokens per model, 90 din**, Singapore region; qwen3.7-max jaise models | No | **Free quota khatam hone par AUTO pay-as-you-go billing ON ho jaati hai by default!** Console mein **"Free Quota Only"** pehle se enable karo warna paisa kat sakta hai. OpenAI-compatible |
| **ModelScope (Alibaba)** | 55+ free open models (Qwen, DeepSeek V4.1 Flash, GLM-4.7 Flash…) — "Magicubes" quota system, free, no billing | No (phone verify) | Concurrency platform load par dynamic; China-based platform |
| **SiliconFlow** | 15+ models ¥0 (Qwen3-8B, Qwen2.5-7B-Instruct, GLM-4-9B, DeepSeek-R1-distill, Xing 4.x, Qwen-Image, BGE embeddings…) | No | Rotating promos; `.cn` platform (Beijing company); region/account par depend |
| **OVHcloud AI Endpoints** | Free-tagged models: Olala text models, Qwen3Guard moderation, SDXL (EOL 2027), Riva TTS voices; anonymous access **2 RPM per IP** | No (email signup) | Kuch models par hi free tag; beta |
| **Qwen Studio / Model Studio chat** | Web chat + API par Qwen 3.6-Plus / 3.6-Max free access (1M context) | No | Region-specific; quota dynamic |

---

## 5. Image generation — free, no card

| Option | Free kya hai | Card | Notes (verified Nov–Dec 2026) |
| --- | --- | --- | --- |
| **Cloudflare Workers AI** | 10K Neurons/day isi quota se — FLUX schnell variant, Stable Diffusion, embeddings bhi | No | Sabse reliable recurring image quota. Free plan par quota khatam = error (no bill) |
| **Pollinations.ai — Classic keyless** | `image.pollinations.ai` (1 image model, 768×768, watermark, **45s apart, ~1/day batch limit**) + `text.pollinations.ai` (GPT-6 Luna, **100 replies/day**, 00:00 UTC reset) | No — no signup | Over limit → HTTP 402. Best-effort, no SLA. `private=true` se public feed se bacho |
| **Pollinations.ai — full API** | Quest Pollen (dashboard se quests complete karo — card nahi) | No | `gen.pollinations.ai/v1`, key `enter.pollinations.ai` se. Hourly free Pollen band (sirf one-time Quest rewards). Free models par Quest balance chalta hai; paid-only models (Claude, Gemini 4 Argon, DeepSeek V4 Pro) nahi |
| **Stability AI** | New Developer account (Google sign-in): **25 credits ≈ $0.25** (~8 Core images ya 3 Ultra) — one-time | Not stated | Free tier par inputs training mein use ho sakte hain; commercial use allowed |
| **Hugging Face Inference Providers** | **$0.10/month** free credit (routed inference) | No | Bahut chhota — image models par kuch hi generations. ZeroGPU Spaces (free community Spaces) bhi hain — daily GPU minutes cap, queue |
| **AI Horde** | Volunteer GPU network — anonymous key `0000000000` se Stable Diffusion | No | 512×512 (anonymous cap ~580×580), ~50s/image, queue, NSFW false positives, no SLA. Paid services ko "give back" rule |
| **Google AI Studio (images)** | ❌ Nano Banana family ab paid-only (Dec 2025 se free image tier kata) | — | Text free hai, images nahi |
| **Lumenfall.ai** | FLUX.1 [schnell] FP8 **free per image** ("Free to try") | No | Media gateway, provider price par no markup |

---

## 6. Audio / speech

| Option | Free | Card |
| --- | --- | --- |
| **Groq Whisper Large v3** | 20 RPM, 2,000 RPD speech-to-text | No |
| **Gemini API** | Flash TTS models, Gemini 3.5 Transcribe, Live models — free tier par | No |
| **OVH Riva TTS** | 4 free Riva TTS voices (free-tagged endpoints) | No |
| **Pollinations Classic** | text/image ke saath audio endpoints (Quest/key rules apply) | No |

---

## 7. Local / "free forever" options (no API needed)

- **Ollama:** ek command mein open model download + serve — OpenAI-compatible `http://localhost:11434/v1`. No rate limits, data machine par hi. (LM Studio bhi same kaam GUI mein.)
- **Hugging Face Spaces (ZeroGPU):** community SD/FLUX Spaces free — daily GPU minutes cap + queue.
- **Google Colab / Kaggle notebooks:** free GPU par open-weight models fine-tune/test karo.

---

## 8. ❌ "Free lagta hai lekin free NAHI hai" — ye mat use karo bina verify kiye

| Provider | Asli reality (Dec 2026) |
| --- | --- |
| **Cerebras Inference** | Free tier **khatam (16 July 2026)**. Sirf $5 one-time trial credit — **card verified chahiye**, 30 din expire, phir PayGo. "1M tokens/day free" wali har purani guide galat hai |
| **GitHub Models** | **Retired 30 July 2026** — poora service band. Koi bhi naya integration ispe mat banao |
| **Chutes.ai** | Free tier band — paid plans ($10/$20 month) only |
| **Kimi / Moonshot API** | Free tier hataya — minimum **$1 recharge** mandatory |
| **Together AI** | Free FLUX.1 schnell endpoint hataya; general models ke liye min $5 deposit |
| **Experiential Labs** | 1M tokens/day free — lekin **$1 card verification refundable** chahiye → card wala category |
| **Novita / Fireworks / DeepInfra** | Trial credits — usually card required. Free-standing tier nahi |
| **MiniMax platform** | "Free quota for new users" docs mein mention hai par amount nahi — treat as unverified |
| **Google Gemini 4 Carbon/Argon/Neon, Nano Banana, Veo, Lyria** | Paid only — free tier par nahi |
| **Kahin ka bhi "free API key" jo GitHub/Discord/forums par post ho** | Kisi aur ka key — terms violation, kabhi bhi revoke, prompts leak. **Kabhi mat use karo** |

---

## 9. Privacy & data gotchas (free tier = aapka data)

| Provider | Free tier par data? | Kya karein |
| --- | --- | --- |
| **Google Gemini** | Haan — EU/UK/EEA ke bahar prompts products improve mein jaate hain | Customer/confidential data mat bhejo; EU account better |
| **Mistral Free mode** | Default haan (training) | Admin panel se opt-out karo |
| **Kilo Auto Free** | Partner endpoints prompts retain kar sakte hain | Terms check karke hi confidential bhejo |
| **Cohere trial** | Eval only, non-commercial | Production ke liye paid |
| **NVIDIA NIM** | Prototyping only | Production = license |
| **Groq / Cerebras (terms) / Pollinations** | Training nahi (per published terms) | Phir bhi secrets free APIs par mat bhejo — **best practice: kabhi bhi API keys/passwords/OTP kisi AI ko mat bhejo** |

**Golden rules:**

1. Free tier = prototyping/evaluation budget, production nahi. Uptime guarantees nahi hote.
2. Limits per **account/organization/project** hoti hain — keys badalne se quota nahi badhta.
3. 429 = limit khatam; backoff lagao, dusre provider par fallback rakho (multi-provider strategy).
4. Free lineups roz change hote hain — isliye har entry ke saath date hai. Mahine mein ek baar re-check karo.

---

## 10. Practical recommendation (NEXORA / ₹0 budget)

**Text LLM (primary):** Google AI Studio (`gemini-3.8-flash` ya `gemini-4-hydrogen`) + OpenRouter `:free` (ek key, bahut saare models) + Groq (fast fallback) — teeno cardless, teeno standing free tiers.

**Coding agent:** OpenCode + OpenRouter `:free` / Groq keys; local Ollama fallback (internet/quota zero).

**Bulk / high volume:** ek provider par depend mat karo — Gemini + OpenRouter + Groq + Cloudflare + SambaNova quotas rotate karo; 429 aaye to dusre par failover.

**Images:** Cloudflare Workers AI (recurring 10K neurons/day) + Pollinations Classic (quick tests) + HF ZeroGPU Spaces (exploration).

**Privacy:** free tier par bhi customer data, passwords, API keys, confidential source code kabhi mat bhejo.

---

## 11. Quick links

- Google AI Studio: https://aistudio.google.com/ • rate limits: https://ai.google.dev/gemini-api/docs/rate-limits • pricing: https://ai.google.dev/gemini-api/docs/pricing
- Groq: https://console.groq.com/ • limits: https://console.groq.com/docs/rate-limits
- OpenRouter free: https://openrouter.ai/models?max_price=0 • limits: https://openrouter.ai/docs/api-reference/limits
- Cloudflare Workers AI: https://developers.cloudflare.com/workers-ai/
- NVIDIA NIM: https://build.nvidia.com/
- SambaNova: https://cloud.sambanova.ai/ • https://docs.sambanova.ai/docs/en/models/rate-limits
- Mistral: https://console.mistral.ai/ • https://docs.mistral.ai/admin/billing-usage/usage-limits
- Z.ai: https://z.ai/ • Cohere: https://dashboard.cohere.com/
- Requesty: https://www.requesty.ai/models/free • Kilo: https://kilo.ai/docs/getting-started/using-kilo-for-free
- Alibaba Model Studio: https://www.alibabacloud.com/en/product/model-studio (⚠️ enable "Free Quota Only")
- ModelScope: https://modelscope.cn/ • SiliconFlow: https://siliconflow.com/
- OVH AI Endpoints: https://www.ovhcloud.com/en/ai-endpoints/
- Pollinations: https://pollinations.ai/ • key: https://enter.pollinations.ai/
- HF Inference Providers: https://huggingface.co/docs/inference-providers
- Ollama: https://ollama.ai/

---

*Sources: provider official docs/pricing/rate-limit pages (ai.google.dev, console.groq.com, inference-docs.cerebras.ai, docs.mistral.ai, docs.sambanova.ai, developers.cloudflare.com, docs.cohere.com, openrouter.ai, pollinations.ai terms/docs), plus independent trackers cross-checked in Nov–Dec 2026 (klymentiev.com, freellmapihub.com, freellmapi.co, agentdeals.dev, aifreeapi.com, apidog.com, scriptrun.ai, developersdigest.tech, github.com/nejib1/Free-LLM, github.com/pacocartones/free-llm-api-hub). Jahan sources conflict karte hain (Mistral Free-mode API, SambaNova plans wording), wo explicitly marked hai.*
