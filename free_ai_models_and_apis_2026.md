# Free AI Models, Free APIs aur OpenCode jaise Platforms — 2026 Guide

**Last checked:** 8 December 2026  
**Focus:** text/reasoning/coding LLMs, APIs, coding-agent platforms aur free chat apps.  
**Budget assumption:** ₹0, isliye no-credit-card options ko sabse pehle rakha gaya hai.

> **Scope note:** Internet par har free AI tool ki literal complete list banana mumkin nahi hai—naye tools aur temporary promotions roz aate-jaate hain. Yeh guide major, practical aur verify kiye gaye options ka curated roundup hai. Image/video/music generators ki poori directory is scope mein nahi hai.

## Sabse zaroori baat: 4 alag cheezein samjho

1. **Context window** = ek request mein model kitne tokens ko ek saath padh sakta hai. Yeh free monthly quota nahi hai.
2. **TPD / daily tokens** = ek din mein total input+output tokens ki limit, agar provider publish karta hai.
3. **RPM/RPD** = requests per minute / requests per day. 1 request mein bahut saare tokens ho sakte hain; isliye request limit aur token limit alag hain.
4. **Free chat app ≠ free API.** ChatGPT, Claude ya DeepSeek ki website free ho sakti hai, lekin unka developer API phir bhi paid ho sakta hai.

Jahan provider daily/monthly token budget publish nahi karta, wahan maine **“नहीं है / प्रकाशित नहीं”** likha hai—koi andaaza laga kar token quota nahi banaya.

---

# Part 1 — No-credit-card API options (model capability ke hisaab se)

Ranking approximate hai. Maine general intelligence, reasoning/coding capability, long-context support aur tumhare AI-agent/coding use-case ko weight diya hai. Different models ko same benchmark par test kiye bina yeh exact scientific ranking nahi hai.

| Rank | Provider / free API | Useful free model(s) | Context window | Daily limit | Monthly limit | Credit card? | Best use |
|---:|---|---|---:|---|---|---|---|
| **1** | [Google AI Studio / Gemini API](https://aistudio.google.com/) | Gemini 3.8 Flash; Gemini 3.1 Flash-Lite (free-tier availability can vary) | **1,048,576** input; 65,536 max output for Gemini 3.8 Flash | Exact model-wise RPM/RPD/TPM is shown in AI Studio; fixed public daily token quota: **नहीं है** | Fixed monthly token quota: **नहीं है** | **No** for free AI Studio tier | Best all-round starting model: reasoning, long context, multimodal input, agentic coding |
| **2** | [Requesty free API gateway](https://www.requesty.ai/models/free) | NVIDIA Nemotron 3 Ultra 550B; Nemotron 3.5 Lightning; Gemma 4 31B | Nemotron 3 Ultra / 3.5 Lightning: **1M**; Gemma 4 31B: **262K** | **200 requests/day** shared across free models | Token/month allowance: **नहीं है**; request quota resets daily | **No** | Strong multi-model API gateway; one OpenAI-compatible endpoint; easiest way to sample several free hosted models |
| **3** | [GroqCloud](https://console.groq.com/) | `openai/gpt-oss-120b`, `openai/gpt-oss-20b` | **131,072** | GPT-OSS 120B: **1,000 requests/day** | Monthly token quota: **नहीं है** | **No** for free developer access | Fast inference; good for tool use, coding agents and frequent API calls |
| **4** | [Z.AI / GLM API](https://z.ai/) | `glm-4.7-flash`; `glm-4.5-flash`; `glm-4.6v-flash` (vision) | GLM-4.7-Flash: **200K**; other Flash models: model docs/dashboard check karo | Exact free quota/rate: **प्रकाशित नहीं** | **प्रकाशित नहीं** | **No** (free Flash tier) | Coding/chat; GLM-4.6V-Flash ke through vision input bhi |
| **5** | [OpenRouter — Free Models](https://openrouter.ai/collections/free-models) | Free model IDs ke end mein `:free`; current catalogue mein Nemotron / Gemma jaise models aate-jaate rehte hain | **Model ke hisaab se alag**; selected model page check karo | **50 requests/day** and **20 requests/minute** for `:free` variants | Monthly token quota: **नहीं है** | **No** for `:free` models; credits khareedna zaroori nahi | Ek API se bahut saare free models compare/try karna; `openrouter/free` auto-routing option |
| **6** | [Kilo Code — Auto Free](https://kilo.ai/docs/getting-started/using-kilo-for-free) | `kilo-auto/free` plus rotating free coding models | Selected upstream model par depend; one fixed context: **नहीं है** | Fixed Kilo daily request/token number: **प्रकाशित नहीं**; upstream model rate limits apply | Fixed monthly quota: **प्रकाशित नहीं** | **No** for free-model path | Coding agent in VS Code / JetBrains / CLI; API key configure kiye baghair free models try karna |
| **7** | [Cohere Trial API](https://dashboard.cohere.com/api-keys) | Cohere trial-key-accessible Command models | Model-specific; one universal context number: **नहीं है** | Chat API: **20 requests/minute per model** | **1,000 API calls/month** | **No** for trial key | RAG, document question-answering, embeddings/reranking and structured enterprise-style workflows |

### Important notes on the top no-card options

**1) Gemini API:** Google’s pricing page lists Gemini 3.8 Flash as free-tier eligible, with 1M input context and 65,536 output tokens. However, the exact free RPM/RPD/TPM is project/model-specific and visible in AI Studio; Google does not publish one fixed daily or monthly token pool for every free account. Free-tier content may be used to improve Google products, so avoid sending private customer data, passwords, API keys or confidential source code.  
Links: [Gemini pricing](https://ai.google.dev/gemini-api/docs/pricing) · [Rate limits](https://ai.google.dev/gemini-api/docs/rate-limits) · [Model specs](https://aistudio.google.com/docs/models/gemini-3.8-flash)

**2) Requesty:** Its free plan states 200 requests/day and no credit card. The currently listed free endpoints include Nemotron 3 Ultra 550B (1M context), Nemotron 3.5 Lightning (1M) and Gemma 4 31B (262K). Free-model membership can change. The daily request number is not a monthly token allocation.  
Links: [Free models](https://www.requesty.ai/models/free) · [Pricing](https://www.requesty.ai/pricing)

**3) Groq:** Published free limits for `openai/gpt-oss-120b` are **30 RPM, 1,000 RPD, 8,000 TPM and 200,000 TPD**. Model context is 131,072 tokens; maximum output is 65,536. The 200K TPD limit is the meaningful daily token cap—there is no separate published monthly token allowance.  
Links: [Groq rate limits](https://console.groq.com/docs/rate-limits) · [Models/context](https://console.groq.com/docs/models)

**4) Z.AI:** Its free pricing applies to selected Flash models, not every GLM model. GLM-4.7-Flash is listed with 200K context; exact account quota/rate limits are not published publicly and may be visible only in the account console. Make sure the model ID is the free Flash model, not a paid `FlashX`/flagship variant.  
Links: [Z.AI](https://z.ai/) · [API documentation](https://docs.z.ai/)

**5) OpenRouter:** Only variants labelled `:free` are guaranteed to be free without buying credits. The current rule is 20 requests/minute and 50/day. Buying $10 credits raises the free-variant daily limit, but that is no longer a zero-spend approach, so it is not part of the no-budget recommendation. Model availability/context varies.  
Links: [Free models](https://openrouter.ai/collections/free-models) · [Rate-limit guide](https://openrouter.ai/docs/api-reference/limits)

**6) Kilo Code:** Auto Free routes requests across free partner models. Its free model catalogue is dynamic and upstream providers can rate-limit you. Some partner endpoints may retain prompts or use them to improve services; do not send confidential data through Auto Free unless you have checked the exact model/provider terms.  
Links: [Using Kilo for Free](https://kilo.ai/docs/getting-started/using-kilo-for-free) · [Free coding models](https://kilo.ai/landing/free-models)

**7) Cohere:** Trial keys are free and limited to 1,000 calls/month; Chat is limited to 20 calls/minute per model. These are **API-call** limits, not 1,000 tokens. The context window is model-specific, so choose the exact model first and check its model card. Trial keys are intended for evaluation, not production/commercial serving.  
Links: [Rate limits](https://docs.cohere.com/docs/rate-limits) · [FAQ](https://docs.cohere.com/v2/docs/cohere-faqs)

---

# Part 2 — Free API access, but card/quota details need extra care

These are still useful, but I am not mixing them with the verified no-card shortlist because the card requirement is not fully clear, the allowance uses a different unit, or the model access is restricted.

| Provider | Free allowance | Context | Daily/monthly tokens | Card / caveat |
|---|---|---:|---|---|
| [SambaNova Cloud](https://cloud.sambanova.ai/) | Free tier is applied when **no payment method is linked**; published limits are 20 RPM, 20 RPD and 200,000 TPD | `gpt-oss-120b` / other models: model-specific; check the live model list | **200,000 tokens/day**; monthly token number: **नहीं है** | Docs define the no-payment-method tier, but card wording is not perfectly explicit everywhere; treat card requirement as **not conclusively published** |
| [Cloudflare Workers AI](https://developers.cloudflare.com/workers-ai/) | **10,000 Neurons/day** on Workers Free plan; resets at 00:00 UTC | Example `gpt-oss-120b`: **128K** | Tokens/day: **नहीं है**—Neurons are a compute unit, not a fixed number of tokens; monthly free allocation: **नहीं है** | Free-plan access is available, but some newer models explicitly require a paid billing method |
| [Hugging Face Inference Providers](https://huggingface.co/docs/inference-providers/pricing) | **$0.10 monthly credit** for free users | Selected model ke hisaab se; no universal context | Token/day and token/month: **नहीं है**; $0.10 credit is the monthly limit | No provider account needed for routed requests; extra usage requires purchased credits. $0.10 may be exhausted quickly |
| [NVIDIA NIM API Catalog](https://build.nvidia.com/) | NVIDIA Developer Program members get free hosted NIM API endpoints for prototyping | Per selected model; check its model card | Daily/monthly tokens and request caps: **प्रकाशित नहीं** | Credit-card requirement for API-trial access: **not stated clearly**; account/program membership needed |
| [Vercel AI Gateway](https://vercel.com/ai-gateway) | Current pricing describes a **$5/month credit** for a free Vercel team; free-tier model subset and lower model rate limits | Per model | Token/month: fixed number **नहीं है**; $5 credit/month is the published allowance | Card requirement: **not clearly stated**; free model subset and upstream limits apply |

### More details

- **SambaNova:** Free tier is explicitly associated with having no payment method linked. Its published free limits are 20 RPM, 20 RPD and 200,000 tokens/day. A monthly token budget is not published.  
  [Official rate-limit page](https://docs.sambanova.ai/docs/en/models/rate-limits)
- **Cloudflare:** 10,000 Neurons/day is a shared daily compute budget, not “10,000 tokens”. Each model burns Neurons differently. A handful of frontier models now require a paid billing method.  
  [Pricing](https://developers.cloudflare.com/workers-ai/platform/pricing/) · [Model catalogue](https://developers.cloudflare.com/workers-ai/models/)
- **Hugging Face:** Every free user receives $0.10/month of routed inference credits. There is no official universal conversion from that dollar credit to tokens because model prices differ.  
  [Pricing and billing](https://huggingface.co/docs/inference-providers/pricing)
- **NVIDIA:** The Developer Program says hosted NIM API endpoints are free for prototyping, and downloadable NIM services can be used for development/testing. Exact public hosted-endpoint token quotas are not stated.  
  [NVIDIA NIM FAQ](https://docs.api.nvidia.com/nim/docs/product)
- **Vercel:** The free credit is money, not a fixed token amount. Token count depends on which upstream model you choose. Its current Free tier has lower per-model limits and a subset of models.  
  [Vercel AI Gateway pricing](https://vercel.com/docs/ai-gateway/pricing)

---

# Part 3 — Free trial / one-time credits (not permanent free APIs)

| Provider | Free offer | Daily/monthly quota | Context | Credit card? | Reality |
|---|---|---|---|---|---|
| [Cerebras Inference](https://www.cerebras.ai/inference) | **$5 one-time credits**, expire after 30 days | Model-specific; trial rate-limit table applies; no recurring monthly free allocation | GPT-OSS 120B: model spec up to 131K, but free-trial cap may differ | **Yes — verified payment method** | Great speed for testing, but not a permanent free tier |
| [Vercel AI Gateway](https://vercel.com/docs/ai-gateway/pricing) | $5/month credit (recurring free tier, not a signup trial) | Per-model limit; token count depends on model pricing | Per model | Not clearly stated | Kept in Part 2 because it renews monthly |
| [Other short-term promotions](https://openrouter.ai/collections/free-models) | Individual providers sometimes temporarily mark models free | Often no monthly token pool; model-specific | Per model | Varies | Promotion can disappear without notice; check model price before every project |

Cerebras sources: [official pricing](https://www.cerebras.ai/pricing) · [trial-limit details](https://inference-docs.cerebras.ai/support/rate-limits)

---

# Part 4 — Coding-agent platforms like OpenCode

These platforms are **tools/agents** that operate on your code. They are not all model companies. Some include free hosted models; others need a free API key from Part 1 or a local model.

| Platform | Link | What it does | Free access | API-key requirement |
|---|---|---|---|---|
| **OpenCode** | https://opencode.ai/ | Open-source coding agent: terminal, desktop, mobile and SDK; works with many providers and local models | Has a changing set of built-in free models; run `/models` to see what is available | Built-in OpenCode free models can be used inside OpenCode; external providers need their own credentials |
| **Kilo Code** | https://kilo.ai/ | Coding agent for VS Code / JetBrains, CLI and cloud tasks | Auto Free (`kilo-auto/free`) automatically routes to available free models | No separate upstream key for Auto Free; BYOK supported |
| **Roo Code** | https://roocode.com/ | Open-source agentic coding extension with modes and tools | Extension is free; inference is not automatically free | Bring your own provider key or local model |
| **Cline** | https://cline.bot/ | Agentic coding extension that can edit files, run commands and use tools | Extension is free; free models depend on provider | Bring your own API key or local model |
| **Continue** | https://www.continue.dev/ | Open-source AI code assistant and model configuration for IDEs | Software is free; local/free APIs can be connected | Provider key or local model |
| **Aider** | https://aider.chat/ | Terminal pair-programmer for editing Git repositories | Tool is free/open source; model inference is separate | API key or local model |
| **Ollama** | https://ollama.com/ | Runs open-weight models locally and exposes a local API | Local inference has no per-token provider bill | No cloud API key for local models; requires suitable hardware/storage |
| **LM Studio** | https://lmstudio.ai/ | Download/run local models, use chat UI and local server API | Local use is free for personal/local experimentation | No provider API key for local models; hardware is your limit |

### OpenCode — details

- OpenCode is an agent/platform; you can connect Google, Groq, OpenRouter, Requesty, SambaNova, Cloudflare, NVIDIA, local Ollama/LM Studio and other supported providers.
- Start with `/connect`, then choose the provider and add its key; use `/models` to select the actual model.
- Its own free model catalogue is time-limited/rotating. Some models are only available through OpenCode and cannot be called as a normal third-party API endpoint.
- Privacy is model-specific. OpenCode lists exceptions where data may be retained or used to improve a model. Check the privacy notes beside each free model before using private code.

Useful docs: [OpenCode models](https://opencode.ai/docs/models) · [Providers](https://opencode.ai/docs/providers) · [Console models/free list](https://opencode.ai/docs/console/models) · [Product](https://opencode.ai/product)

### Kilo Code — details

- `Auto Free` automatically selects from available free coding models.
- You can filter the model picker for models labelled `free`.
- Free model availability changes; upstream providers can rate-limit a request.
- Some free partner endpoints may log prompts/outputs and use them to improve services. Do not paste confidential information into Auto Free unless the exact provider policy is acceptable.

Docs: [Using Kilo for Free](https://kilo.ai/docs/getting-started/using-kilo-for-free) · [Free model directory](https://kilo.ai/landing/free-models)

### Local models: Ollama / LM Studio

Local models do not have a hosted API’s daily/monthly token quota. Their practical limits are RAM, VRAM, disk space, speed and the model's own context window. The model context depends on the downloaded model and its configuration.

**Your device constraint:** You previously mentioned a Windows laptop with 4 GB RAM and integrated graphics. That laptop is not a good machine for running a capable 7B–30B local model. You may experiment with very small quantized models, but hosted free APIs will be much more practical for your main AI system. Keep local models as a later experiment rather than your primary setup.

---

# Part 5 — Free AI chat websites/apps (not developer APIs)

Yeh apps browser/mobile par use karne ke liye hain. Inka free use API key ya free API quota nahi deta.

| Service | Link | Free offering | Context / usage info | Daily/monthly token quota |
|---|---|---|---|---|
| **ChatGPT** | https://chatgpt.com/ | Free chat, web search, data/file tools and limited advanced features; current default model/limits can change | Free-account context/token ceiling is not stated as one stable public number | **Tokens/day: नहीं है**; everyday text chat is described as unlimited subject to safeguards, while tools have separate limits |
| **Gemini** | https://gemini.google.com/ | Free personal-account access to Flash models; feature access changes over time | Standard no-paid-plan app context: **32K tokens** | Exact prompt/token count is compute-based and not publicly fixed; limit refreshes every 5 hours and has a weekly cap |
| **Claude** | https://claude.ai/ | Free chat, web search, files/code features with limited use | One universal free-app context number: **नहीं है**; varies by model | Exact token/message total: **नहीं है**; limited usage every 5 hours and every week |
| **Mistral Le Chat / Vibe** | https://chat.mistral.ai/ | Free mode includes monthly Vibe/chat/coding allowance | Context depends on selected model | Exact token quota: **प्रकाशित नहीं**; Free mode is not API usage |
| **DeepSeek Chat** | https://chat.deepseek.com/ | Free chat app | App context/quota can change; no fixed public token budget listed here | Tokens/day and month: **प्रकाशित नहीं**; DeepSeek's developer API is paid, not a permanent free API |

Official help pages: [ChatGPT Free FAQ](https://help.openai.com/en/articles/9275245-chatgpt-free-tier-faq) · [Gemini app limits/context](https://support.google.com/gemini/answer/16275805?hl=en-IN) · [Claude Free pricing/limits](https://claude.com/pricing) · [Mistral Free-mode/API limits](https://docs.mistral.ai/admin/billing-usage/usage-limits)

---

# Part 6 — Services people often assume are free APIs, but are not

| Service | Free chat/product? | Developer API free? | What to remember |
|---|---|---|---|
| **OpenAI API** | ChatGPT has a free consumer tier | No ongoing general free API token allowance is published | ChatGPT Free usage does not pay for API calls |
| **Anthropic / Claude API** | Claude has a free chat tier | **No free API tier or new-account free credits** | API needs credits; minimum top-up is stated as $5 |
| **DeepSeek API** | DeepSeek Chat app is free | No permanent free API tier in the published pricing | Promotional credits may occasionally exist, but do not build a project assuming they will renew |
| **Mistral API** | Mistral Free mode includes Vibe/Studio playground use | **No API usage in Free mode** | API keys can be created, but model API calls return 402 until pay-as-you-go/prepaid credits or an API-including plan is active |
| **Cerebras Inference** | Playground/API trial | $5 trial only, not always-free | Current trial requires a verified payment method and expires after 30 days |

Sources: [Claude API pricing/FAQ](https://platform.claude.com/docs/en/about-claude/pricing) · [Mistral usage limits](https://docs.mistral.ai/admin/billing-usage/usage-limits) · [Cerebras pricing](https://www.cerebras.ai/pricing)

---

# Part 7 — My recommended zero-budget setup for your AI system

Tumhara goal ek AI earning/automation system banana hai jahan AI maximum kaam khud kare aur tum sirf important approvals do. Starting budget ₹0 hai. Is hisaab se main yeh stack choose karunga:

| Role | Recommended tool/model | Reason |
|---|---|---|
| Main reasoning / planning model | **Gemini 3.8 Flash via Google AI Studio** | 1M context, advanced reasoning/agentic coding; free-tier access to the model is listed |
| Coding agent / project operator | **OpenCode** | Open-source agent, model switching, local/provider flexibility |
| Easy free coding-agent alternative | **Kilo Code Auto Free** | Can start with free coding models without manually configuring an upstream key |
| Strong free fallback API | **Groq GPT-OSS 120B** | Published 200K tokens/day and 1K requests/day; fast inference |
| Multi-model testing | **Requesty** | 200 free requests/day, 1M-context Nemotron models, one API gateway |
| Try many free models | **OpenRouter** | Many changing free models with one API key; 50 calls/day for `:free` |
| Smaller utility / classification tasks | **Z.AI GLM-4.7-Flash** or **Gemma 4 31B** | Additional free models for routing, drafts, extraction and comparison |
| Long-term local/private experiments | **Ollama / LM Studio later** | No cloud-token bill, but your 4 GB RAM laptop is too limited for strong local models |

## Practical order to sign up

1. Create a Google AI Studio account and generate a Gemini API key.
2. Create a Groq account and generate a Groq API key.
3. Create a Requesty account; use its free API key and test Nemotron 3 Ultra / Gemma 4.
4. Create an OpenRouter account and use only model IDs ending in `:free`.
5. Install OpenCode or Kilo Code and connect the provider(s) you want to use.
6. Keep one primary model and at least two fallbacks. Add an automatic fallback when a provider returns a rate-limit error (`429`).
7. Set strict spend controls; never connect a payment method to an account you intend to keep strictly free.

## Best model selection by task

- **Planning, architecture, long documents, complex reasoning:** Gemini 3.8 Flash.
- **Coding-agent tool calls and code edits:** Gemini 3.8 Flash or Nemotron 3 Ultra; compare results on the same repository task.
- **High-throughput short tasks / summaries / classification:** Groq GPT-OSS 20B/120B or Z.AI Flash.
- **RAG / embeddings / reranking experiments:** Cohere trial or Hugging Face monthly credits.
- **Model comparison:** OpenRouter / Requesty; check the model's price is still `$0` before calling it.

## Safety and privacy checklist

- Never paste API keys, passwords, OTPs, private customer records or confidential source code into a free model unless you have checked the provider's data-retention/training terms.
- Gemini free-tier content may be used to improve Google products. Some Kilo/OpenCode partner free models may also log prompts or use them to improve services.
- Put API keys in environment variables or the coding tool's secret store. Never hard-code them in a public GitHub repository.
- Do not let an agent auto-run destructive shell commands or deploy/publish changes without your approval.
- Add a monthly budget cap of ₹0 / $0 where possible; turn off paid fallback routes.
- Free model availability and quotas change frequently. Check the provider's live dashboard before using it in a production workflow.

---

# Part 8 — Source links / verification references

Primary provider documentation used for the key quota figures:

- [Google Gemini API pricing](https://ai.google.dev/gemini-api/docs/pricing)
- [Google Gemini API rate limits](https://ai.google.dev/gemini-api/docs/rate-limits)
- [Google AI Studio Gemini 3.8 Flash model specs](https://aistudio.google.com/docs/models/gemini-3.8-flash)
- [Groq rate limits](https://console.groq.com/docs/rate-limits)
- [Groq supported models/context windows](https://console.groq.com/docs/models)
- [Requesty free models](https://www.requesty.ai/models/free)
- [Requesty pricing](https://www.requesty.ai/pricing)
- [OpenRouter free models and rate limits](https://openrouter.ai/collections/free-models)
- [Cohere API rate limits](https://docs.cohere.com/docs/rate-limits)
- [SambaNova rate limits](https://docs.sambanova.ai/docs/en/models/rate-limits)
- [Cloudflare Workers AI pricing](https://developers.cloudflare.com/workers-ai/platform/pricing/)
- [Cloudflare model catalogue](https://developers.cloudflare.com/workers-ai/models/)
- [Hugging Face Inference Providers pricing](https://huggingface.co/docs/inference-providers/pricing)
- [NVIDIA NIM FAQ](https://docs.api.nvidia.com/nim/docs/product)
- [Vercel AI Gateway pricing](https://vercel.com/docs/ai-gateway/pricing)
- [OpenCode models](https://opencode.ai/docs/models)
- [OpenCode providers](https://opencode.ai/docs/providers)
- [Kilo Code free usage](https://kilo.ai/docs/getting-started/using-kilo-for-free)
- [Mistral Free mode / API restriction](https://docs.mistral.ai/admin/billing-usage/usage-limits)
- [Claude API pricing and no-free-tier FAQ](https://platform.claude.com/docs/en/about-claude/pricing)
- [Gemini app limits and context](https://support.google.com/gemini/answer/16275805?hl=en-IN)
- [ChatGPT Free Tier FAQ](https://help.openai.com/en/articles/9275245-chatgpt-free-tier-faq)

**Important:** “Not published” means the provider has not given one stable public number in the linked documentation. It does not mean unlimited. Limits may vary by model, account, region, verification status, organization, and current capacity.
