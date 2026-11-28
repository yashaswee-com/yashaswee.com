import { createLogger } from "@/lib/logger";

const logger = createLogger({ module: "scripts/seed-runner" });
export interface SeedCommand {
  name: string;
  execute: () => Promise<unknown>;
  dependsOn?: string[];
  rollback?: () => Promise<void>;
}

export async function runSeedCommands(commands: readonly SeedCommand[]) {
  const completed = new Set<string>();
  const history: SeedCommand[] = [];
  const available = new Map(commands.map((command) => [command.name, command]));

  for (const command of commands) {
    for (const dependency of command.dependsOn ?? []) {
      if (!available.has(dependency)) {
        throw new Error(
          `Seed command "${command.name}" depends on unknown command "${dependency}"`
        );
      }
    }
  }

  while (completed.size < commands.length) {
    const ready = commands.filter(
      (command) =>
        !completed.has(command.name) &&
        (command.dependsOn ?? []).every((dependency) =>
          completed.has(dependency)
        )
    );

    if (ready.length === 0) {
      throw new Error("Seed command dependency graph contains a cycle");
    }

    for (const command of ready) {
      logger.info(`\n[SEED] ${command.name}`);
      try {
        await command.execute();
        completed.add(command.name);
        history.push(command);
      } catch (error) {
        for (const previous of history.reverse()) {
          await previous.rollback?.();
        }
        throw error;
      }
    }
  }
}
