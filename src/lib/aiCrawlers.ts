/**
 * AI crawler user-agents — training/indexing vs retrieval-augmented search.
 * @see https://github.com/Ghanyte/geo-seo-audit/blob/main/docs/CRAWLERS_TAXONOMY.md
 */

/** Crawlers used to ingest content for model training or broad indexing — block site-wide. */
export const trainingCrawlerUserAgents = [
  "GPTBot",
  "Google-Extended",
  "ClaudeBot",
  "anthropic-ai",
  "CCBot",
  "Bytespider",
  "FacebookBot",
  "cohere-ai",
  "Diffbot",
  "ImagesiftBot",
  "Omgilibot",
  "Applebot-Extended",
] as const;

/** Crawlers that fetch pages for user-initiated AI search / answers — allow marketing pages. */
export const ragCrawlerUserAgents = [
  "OAI-SearchBot",
  "ChatGPT-User",
  "PerplexityBot",
  "Perplexity-User",
  "Claude-SearchBot",
  "Claude-User",
] as const;

export const disallowedPaths = ["/api/"] as const;