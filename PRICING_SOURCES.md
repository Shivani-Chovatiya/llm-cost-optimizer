# Pricing sources

USD per 1M tokens. Standard rates.

## OpenAI

URL: https://developers.openai.com/api/docs/pricing — checked 2026-12-22

- gpt-6.3-astra: input $8 / output $40; cache write $10 / read $0.40
- gpt-6.2-sol: input $2 / output $10; write $2.50 / read $0.10
- gpt-6-luna: input $0.10 / output $0.50; write $0.125 / read $0.01
- Batch 50% off. Cache minimum 1,024 tokens (https://developers.openai.com/api/docs/guides/prompt-caching)

## Anthropic

URL: https://platform.claude.com/docs/en/about-claude/pricing — checked 2026-12-23

- claude-fable-5-2: input $8 / output $40; write $10 / read $0.20
- claude-sonnet-5-6: input $2 / output $10; write $2.50 / read $0.10
- claude-haiku-5-5: input $0.10 / output $0.50 (prompts up to 100k); write $0.125 / read $0.01
- Batch 50% off. Cache minimum 512 tokens (https://platform.claude.com/docs/en/build-with-claude/prompt-caching)

## Google

URL: https://aistudio.google.com/docs/pricing — checked 2026-12-23

- gemini-4-carbon: input $4 / output $20; cached read $0.20
- gemini-4-hydrogen: input $1.50 / output $7.50; cached read $0.075
- gemini-3.5-flash-lite: input $0.30 / output $2.50; cached $0.03 (NOT verified on the official page)
- Implicit caching only. Batch 50% off assumed for Carbon and Flash-Lite (verify). Minimum 4,096 is a placeholder.

## Mistral

URL: https://docs.mistral.ai/inference/pricing — checked 2026-12-23

- mistral-large-4: input $0.70 / output $2.10; cached $0.07
- mistral-5-flash: input $0.21 / output $0.60; cached $0.025
- mistral-5-nano: input $0.105 / output $0.30; cached $0.0125
- Batch saving set to 0 (not verified). Minimum 4,096 is a placeholder.

## DeepSeek

URL: https://api-docs.deepseek.com/quick_start/pricing — checked 2026-12-23

- deepseek-v4-pro: input $1.32 / output $3.96; cache hit $0.044
- deepseek-flash: input $0.30 / output $1.20; cache hit $0.006
- Peak prices used (off-peak is half). No batch discount listed. Minimum 4,096 is a placeholder.

## Groq

URL: https://console.groq.com/docs/models — checked 2026-12-23

- qwen/qwen3.8-27b (preview): input $0.80 / output $4.00
- openai/gpt-oss-120b: input $0.33 / output $0.71; cached $0.17 (cached price NOT verified)
- openai/gpt-oss-20b: input $0.17 / output $0.36; cached $0.09 (cached price NOT verified)
- Batch saving set to 0 (not verified). Minimum 4,096 is a placeholder.

## Assumptions (not published prices)

Cache hit rate 90%. 30% of chat, RAG and agentic requests are routed to the small model. Meterline discount 20% (from the assignment).
