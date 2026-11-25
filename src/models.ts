/**
 * Model catalog for the agy CLI.
 *
 * IDs and names mirror `agy models` exactly, and the ID is passed verbatim to
 * `agy --model` (the effort variant is part of the ID). Keep this list in sync
 * with `agy models` when the CLI adds/removes models.
 */

export interface KnownModel {
  /** Model ID exposed to OpenCode — identical to the `agy models` ID. */
  id: string;
  /** Display name — identical to the `agy models` name. */
  name: string;
  /** Model family for grouping in UI */
  family: string;
}

export const KNOWN_AGY_MODELS: readonly KnownModel[] = [
  // Gemini 4 Neon — supports low/medium/high/xhigh
  { id: "gemini-4-neon-high", name: "Gemini 4 Neon (High)", family: "gemini-4" },
  { id: "gemini-4-neon-xhigh", name: "Gemini 4 Neon (XHigh)", family: "gemini-4" },
  { id: "gemini-4-neon-medium", name: "Gemini 4 Neon (Medium)", family: "gemini-4" },
  { id: "gemini-4-neon-low", name: "Gemini 4 Neon (Low)", family: "gemini-4" },
  // Gemini 4 Carbon — supports low/medium/high
  { id: "gemini-4-carbon-high", name: "Gemini 4 Carbon (High)", family: "gemini-4" },
  { id: "gemini-4-carbon-medium", name: "Gemini 4 Carbon (Medium)", family: "gemini-4" },
  { id: "gemini-4-carbon-low", name: "Gemini 4 Carbon (Low)", family: "gemini-4" },
  // Gemini 4 Argon — supports low/medium/high
  { id: "gemini-4-argon-high", name: "Gemini 4 Argon (High)", family: "gemini-4" },
  { id: "gemini-4-argon-medium", name: "Gemini 4 Argon (Medium)", family: "gemini-4" },
  { id: "gemini-4-argon-low", name: "Gemini 4 Argon (Low)", family: "gemini-4" },
  // Gemini 4 Hydrogen — supports low/medium/high/xhigh
  { id: "gemini-4-hydrogen-high", name: "Gemini 4 Hydrogen (High)", family: "gemini-4" },
  { id: "gemini-4-hydrogen-xhigh", name: "Gemini 4 Hydrogen (XHigh)", family: "gemini-4" },
  { id: "gemini-4-hydrogen-medium", name: "Gemini 4 Hydrogen (Medium)", family: "gemini-4" },
  { id: "gemini-4-hydrogen-low", name: "Gemini 4 Hydrogen (Low)", family: "gemini-4" },
  // Gemini Pro Orchestrator — full IDs, no effort variants of their own
  { id: "gemini-pro-orchestrator-neon", name: "Orchestrator (Neon)", family: "gemini-pro-orchestrator" },
  { id: "gemini-pro-orchestrator", name: "Orchestrator (Carbon)", family: "gemini-pro-orchestrator" },
  { id: "gemini-pro-orchestrator-argon", name: "Orchestrator (Argon)", family: "gemini-pro-orchestrator" },
  // Gemini 3.8 Flash — supports low/medium/high
  { id: "gemini-3.8-flash-high", name: "Gemini 3.8 Flash (High)", family: "gemini-3.8" },
  { id: "gemini-3.8-flash-medium", name: "Gemini 3.8 Flash (Medium)", family: "gemini-3.8" },
  { id: "gemini-3.8-flash-low", name: "Gemini 3.8 Flash (Low)", family: "gemini-3.8" },
  // Claude 5.5 — supports low/medium/high
  { id: "claude-opus-5-5-high", name: "Claude Opus 5.5 (High)", family: "claude-5.5" },
  { id: "claude-opus-5-5-medium", name: "Claude Opus 5.5 (Medium)", family: "claude-5.5" },
  { id: "claude-opus-5-5-low", name: "Claude Opus 5.5 (Low)", family: "claude-5.5" },
  { id: "claude-sonnet-5-5-high", name: "Claude Sonnet 5.5 (High)", family: "claude-5.5" },
  { id: "claude-sonnet-5-5-medium", name: "Claude Sonnet 5.5 (Medium)", family: "claude-5.5" },
  { id: "claude-sonnet-5-5-low", name: "Claude Sonnet 5.5 (Low)", family: "claude-5.5" },
  // GPT-OSS — only medium, no --effort support
  { id: "gpt-oss-120b-medium", name: "GPT-OSS 120B (Medium)", family: "gpt-oss" },
];

/**
 * Effort levels each base family actually accepts (`agy --effort`).
 * Passing an unsupported level together with a suffixed model id makes agy abort
 * ("--model X conflicts with --effort=Y"), so the resolver must never do it.
 */
export const BASE_FAMILY_EFFORTS: Readonly<Record<string, readonly string[]>> = {
  "gemini-4-neon": ["low", "medium", "high", "xhigh"],
  "gemini-4-carbon": ["low", "medium", "high"],
  "gemini-4-argon": ["low", "medium", "high"],
  "gemini-4-hydrogen": ["low", "medium", "high", "xhigh"],
  "gemini-3.8-flash": ["low", "medium", "high"],
  "claude-opus-5-5": ["low", "medium", "high"],
  "claude-sonnet-5-5": ["low", "medium", "high"],
  "gpt-oss-120b": [],
};

/**
 * Base model families (without effort suffix) for OpenCode configs that use `variants` (ctrl+t).
 * Maps family ID -> default catalog model ID when no variant/defaultEffort is selected.
 */
export const BASE_FAMILY_DEFAULTS: Readonly<Record<string, string>> = {
  "gemini-4-neon": "gemini-4-neon-high",
  "gemini-4-carbon": "gemini-4-carbon-high",
  "gemini-4-argon": "gemini-4-argon-high",
  "gemini-4-hydrogen": "gemini-4-hydrogen-high",
  "gemini-3.8-flash": "gemini-3.8-flash-high",
  "claude-opus-5-5": "claude-opus-5-5-high",
  "claude-sonnet-5-5": "claude-sonnet-5-5-high",
  "gpt-oss-120b": "gpt-oss-120b-medium",
};

export const BASE_FAMILY_NAMES: Readonly<Record<string, string>> = {
  "gemini-4-neon": "Gemini 4 Neon",
  "gemini-4-carbon": "Gemini 4 Carbon",
  "gemini-4-argon": "Gemini 4 Argon",
  "gemini-4-hydrogen": "Gemini 4 Hydrogen",
  "gemini-3.8-flash": "Gemini 3.8 Flash",
  "claude-opus-5-5": "Claude Opus 5.5",
  "claude-sonnet-5-5": "Claude Sonnet 5.5",
  "gpt-oss-120b": "GPT-OSS 120B",
};

export const LEGACY_FAMILY_ALIASES: Readonly<Record<string, string>> = {
  "claude-sonnet-5.5": "claude-sonnet-5-5",
  "claude-opus-5.5": "claude-opus-5-5",
  "gemini-3.6-pro": "gemini-4-argon",
  "gemini-3.6-flash": "gemini-3.8-flash",
};

/**
 * Hidden legacy IDs (old OpenCode configs/sessions) -> current agy ID.
 * Not listed in the UI; only resolved so existing sessions keep working.
 */
export const LEGACY_MODEL_ALIASES: Readonly<Record<string, string>> = {
  "claude-sonnet-5.5-high": "claude-sonnet-5-5-high",
  "claude-sonnet-5.5-medium": "claude-sonnet-5-5-medium",
  "claude-sonnet-5.5-low": "claude-sonnet-5-5-low",
  "claude-opus-5.5-high": "claude-opus-5-5-high",
  "claude-opus-5.5-medium": "claude-opus-5-5-medium",
  "claude-opus-5.5-low": "claude-opus-5-5-low",
  "gemini-3.1-pro": "gemini-4-argon-high",
  "gemini-3.1-pro-high": "gemini-4-argon-high",
  "gemini-3.1-pro-low": "gemini-4-argon-low",
  "gemini-3.6-pro-high": "gemini-4-argon-high",
  "gemini-3.6-pro-low": "gemini-4-argon-low",
  "gemini-3.6-flash-high": "gemini-3.8-flash-high",
  "gemini-3.6-flash-low": "gemini-3.8-flash-low",
};

/** All known model IDs for quick lookup */
export const KNOWN_MODEL_IDS = new Set(KNOWN_AGY_MODELS.map((m) => m.id));

/** Model IDs that resolve to the configured defaultModel */
export const COSMETIC_MODEL_IDS = new Set(["antigravity"]);

/** Default model when cosmetic alias "antigravity" is used */
export const DEFAULT_AGY_MODEL = "gemini-3.8-flash-high";

export interface ResolvedAgyModelSpec {
  model: string;
  effort?: string;
}

export interface ResolveAgyModelOptions {
  defaultModel?: string;
  /** Per-call variant effort selected in OpenCode (ctrl+t / providerOptions.agy.effort). */
  effort?: string;
  /** Fallback effort when modelId is a base family id without an explicit suffix. */
  defaultEffort?: string;
}

const EFFORT_SUFFIX = /-(low|medium|high|xhigh)$/;

/**
 * Resolve an OpenCode model ID (and optional variant effort from ctrl+t) to agy CLI arguments.
 *
 * - Full catalog IDs (`gemini-4-neon-high`) pass through verbatim.
 * - Base family IDs (`gemini-4-neon`) combine with `effort` or `defaultEffort` when that
 *   family supports the level (`gemini-4-neon-xhigh`), or fall back to `BASE_FAMILY_DEFAULTS`.
 * - An explicit per-call `effort` also switches the variant of an already-suffixed model ID.
 * - Effort levels the family does not accept are ignored (no `--effort`), since agy aborts
 *   when a suffixed model id and a conflicting `--effort` are combined.
 */
export function resolveAgyModelSpec(
  modelId: string,
  defaultModelOrOpts?: string | ResolveAgyModelOptions,
  effortArg?: string,
): ResolvedAgyModelSpec {
  const opts: ResolveAgyModelOptions =
    typeof defaultModelOrOpts === "string"
      ? { defaultModel: defaultModelOrOpts, effort: effortArg }
      : (defaultModelOrOpts ?? {});

  let id = COSMETIC_MODEL_IDS.has(modelId) ? (opts.defaultModel ?? DEFAULT_AGY_MODEL) : modelId;
  id = LEGACY_FAMILY_ALIASES[id] ?? LEGACY_MODEL_ALIASES[id] ?? id;

  const normEffort = opts.effort?.trim().toLowerCase() || undefined;
  const normDefaultEffort = opts.defaultEffort?.trim().toLowerCase() || undefined;
  const isBaseFamily = id in BASE_FAMILY_DEFAULTS;
  // defaultEffort only fills in base family ids; an explicit suffix always wins over it.
  const desiredEffort = normEffort ?? (isBaseFamily ? normDefaultEffort : undefined);
  const baseFamily = id.replace(EFFORT_SUFFIX, "");
  const supportedEfforts = BASE_FAMILY_EFFORTS[baseFamily] ?? [];

  if (desiredEffort && supportedEfforts.includes(desiredEffort)) {
    const candidate = `${baseFamily}-${desiredEffort}`;
    if (KNOWN_MODEL_IDS.has(candidate)) {
      return { model: candidate };
    }
    // Level agy knows but the catalog has no concrete id for: let agy apply it.
    return { model: baseFamily, effort: desiredEffort };
  }

  if (isBaseFamily) {
    return { model: BASE_FAMILY_DEFAULTS[id] };
  }

  return { model: id };
}

/** Legacy helper */
export function resolveAgyModel(
  modelId: string,
  opts: { defaultModel?: string; effort?: string; defaultEffort?: string },
): string {
  return resolveAgyModelSpec(modelId, opts).model;
}

export function isKnownModel(modelId: string): boolean {
  const resolved = LEGACY_FAMILY_ALIASES[modelId] ?? LEGACY_MODEL_ALIASES[modelId] ?? modelId;
  return KNOWN_MODEL_IDS.has(resolved) || resolved in BASE_FAMILY_DEFAULTS;
}

export function getModelName(modelId: string): string {
  const id = LEGACY_FAMILY_ALIASES[modelId] ?? LEGACY_MODEL_ALIASES[modelId] ?? modelId;
  if (id in BASE_FAMILY_NAMES) return BASE_FAMILY_NAMES[id];
  return KNOWN_AGY_MODELS.find((m) => m.id === id)?.name ?? modelId;
}

export function getModelsByFamily(): Record<string, KnownModel[]> {
  const groups: Record<string, KnownModel[]> = {};
  for (const model of KNOWN_AGY_MODELS) {
    (groups[model.family] ??= []).push(model);
  }
  return groups;
}
