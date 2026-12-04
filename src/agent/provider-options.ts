import type { ThinkingPreset } from "../config.js";

/**
 * Map a `thinking` preset onto per-provider options.
 *
 * DeepSeek switches reasoning with `thinking.type`; OpenAI has no such field and turns
 * reasoning off via `reasoningEffort: "none"` (a real non-reasoning mode on gpt-5.1+).
 * Options for a provider that is not in use are ignored by the AI SDK, so emitting both
 * keys is safe whichever provider backs the target alias.
 */
export function providerOptionsFor(thinking: ThinkingPreset) {
  const deepseek = {
    thinking: {
      type: thinking.enabled ? ("enabled" as const) : ("disabled" as const),
    },
    ...(thinking.reasoningEffort
      ? { reasoningEffort: thinking.reasoningEffort }
      : {}),
  };
  const openai = thinking.enabled
    ? thinking.reasoningEffort
      ? { reasoningEffort: thinking.reasoningEffort }
      : undefined
    : { reasoningEffort: "none" as const };
  return {
    deepseek,
    ...(openai ? { openai } : {}),
  };
}

/**
 * Forced non-thinking options for the helper passes (tone rewrite, output audit, memory
 * command audit): they must stay fast and deterministic and never reason, regardless of
 * what the `thinking` config block says for the main agent.
 */
export const NON_THINKING_PROVIDER_OPTIONS = providerOptionsFor({
  enabled: false,
});
