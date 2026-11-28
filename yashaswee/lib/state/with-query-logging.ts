import { createLogger } from "@/lib/logger";

const logger = createLogger({ module: "query" });

export async function withQueryLogging<T>(
  resource: string,
  fetcher: () => Promise<T>
): Promise<T> {
  try {
    const data = await fetcher();
    const count = Array.isArray(data) ? data.length : undefined;
    logger.debug({ resource, count }, "Query completed");
    return data;
  } catch (error) {
    logger.error({ err: error, resource }, "Query failed");
    throw error;
  }
}
