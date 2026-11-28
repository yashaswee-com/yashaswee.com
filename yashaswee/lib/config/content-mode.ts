export interface ContentMode {
  staticContent: boolean;
  supabaseEnabled: boolean;
}

function readBooleanFlag(
  name: string,
  value: string | boolean | undefined
): boolean {
  if (typeof value === "boolean") {
    return value;
  }

  const normalized = value?.trim().toLowerCase();
  if (normalized !== "true" && normalized !== "false") {
    throw new Error(
      `Missing or invalid ${name}. Set it explicitly to "true" or "false".`
    );
  }
  return normalized === "true";
}

export function getContentMode(): ContentMode {
  return {
    staticContent: readBooleanFlag(
      "NEXT_PUBLIC_STATIC_CONTENT",
      process.env.NEXT_PUBLIC_STATIC_CONTENT
    ),
    supabaseEnabled: readBooleanFlag(
      "NEXT_PUBLIC_SUPABASE_ENABLED",
      process.env.NEXT_PUBLIC_SUPABASE_ENABLED
    ),
  };
}
