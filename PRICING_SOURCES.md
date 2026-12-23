# Pricing sources

## OpenAI

Source: https://developers.openai.com/api/docs/pricing (checked 2026-12-22, short context)

- gpt-6.3-astra: input $8 / output $40 per 1M tokens
  - Prompt caching: write $10 / read $0.40
- gpt-6.2-sol: input $2 / output $10 per 1M tokens
  - Prompt caching: write $2.50 / read $0.10
- gpt-6-luna: input $0.10 / output $0.50 per 1M tokens
  - Prompt caching: write $0.125 / read $0.01
- Batch: 50% off
- Caching minimum: 1,024 tokens (https://developers.openai.com/api/docs/guides/prompt-caching, checked 2026-12-23)

## Anthropic

Source: https://platform.claude.com/docs/en/about-claude/pricing (checked 2026-12-23)

- claude-fable-5-2: input $8 / output $40 per 1M tokens
  - Prompt caching: write $10 / read $0.20
- claude-sonnet-5-6: input $2 / output $10 per 1M tokens
  - Prompt caching: write $2.50 / read $0.10
- claude-haiku-5-5: input $0.10 / output $0.50 per 1M tokens (prompts up to 100,000 tokens)
  - Prompt caching: write $0.125 / read $0.01
- Batch: 50% off
- Caching minimum: 512 tokens (https://platform.claude.com/docs/en/build-with-claude/prompt-caching, checked 2026-12-23)

## Assumptions (not published prices)

- Cache hit rate: 90%
- Routing: 30% of chat, RAG and agentic requests go to the small model
- Meterline discount: 20% off, as given in the assignment

## Known limits

- Higher long-context prices are not included.
