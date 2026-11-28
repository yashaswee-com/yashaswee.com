export interface ContentMode {
  staticContent: boolean;
  supabaseEnabled: boolean;
}

function readBooleanFlag(name: string): boolean {
  const value = process.env[name];
  if (value !== "true" && value !== "false") {
    throw new Error(
      `Missing or invalid ${name}. Set it explicitly to "true" or "false".`
    );
  }
  return value === "true";
}

export function getContentMode(): ContentMode {
  return {
    staticContent: readBooleanFlag("NEXT_PUBLIC_STATIC_CONTENT"),
    supabaseEnabled: readBooleanFlag("NEXT_PUBLIC_SUPABASE_ENABLED"),
  };
}
