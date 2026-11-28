export interface EntityLookup<T> {
  find: () => Promise<T | null>;
  create: () => Promise<T>;
}

export async function getOrCreate<T>(
  label: string,
  lookup: EntityLookup<T>
): Promise<T> {
  const existing = await lookup.find();
  if (existing) return existing;

  try {
    return await lookup.create();
  } catch (error) {
    const concurrent = await lookup.find();
    if (concurrent) return concurrent;
    throw new Error(`Failed to create ${label}`, { cause: error });
  }
}
