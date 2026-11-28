import { timingSafeEqual } from "node:crypto";

import { createSessionToken } from "./session";

export interface CredentialVerifier {
  verify(candidate: string): boolean;
}

export interface SessionIssuer {
  issue(): string;
}

export class PasswordCredentialVerifier implements CredentialVerifier {
  constructor(private readonly expected: string) {}

  verify(candidate: string): boolean {
    const candidateBuffer = Buffer.from(candidate);
    const expectedBuffer = Buffer.from(this.expected);
    return (
      candidateBuffer.length === expectedBuffer.length &&
      timingSafeEqual(candidateBuffer, expectedBuffer)
    );
  }
}

export class HmacSessionIssuer implements SessionIssuer {
  constructor(private readonly secret: string) {}

  issue(): string {
    return createSessionToken(this.secret);
  }
}

export class AuthenticationService {
  constructor(
    private readonly verifier: CredentialVerifier,
    private readonly issuer: SessionIssuer
  ) {}

  authenticate(password: string): string | null {
    return this.verifier.verify(password) ? this.issuer.issue() : null;
  }
}

export class AuthenticationRateLimiter {
  private readonly attempts = new Map<
    string,
    { count: number; expiresAt: number }
  >();

  constructor(
    private readonly maxAttempts = 8,
    private readonly windowMs = 10 * 60 * 1000
  ) {}

  consume(key: string, now = Date.now()): boolean {
    const current = this.attempts.get(key);
    if (!current || current.expiresAt <= now) {
      this.attempts.set(key, { count: 1, expiresAt: now + this.windowMs });
      return true;
    }
    if (current.count >= this.maxAttempts) return false;
    current.count += 1;
    return true;
  }
}

export function parsePassword(value: unknown): string {
  if (
    typeof value !== "object" ||
    value === null ||
    !("password" in value) ||
    typeof value.password !== "string"
  ) {
    throw new TypeError("A password string is required");
  }
  return value.password;
}

export function createAuthenticationService(secret: string | undefined) {
  if (!secret) throw new Error("PAGE_ACCESS_PASSWORD is not configured");
  return new AuthenticationService(
    new PasswordCredentialVerifier(secret),
    new HmacSessionIssuer(secret)
  );
}
