import { createHmac, timingSafeEqual } from "node:crypto";

const SESSION_COOKIE = "authToken";
const SESSION_TTL_SECONDS = 60 * 60;

export { SESSION_COOKIE };

export function createSessionToken(
  secret: string,
  now = Date.now()
): string {
  const expiresAt = Math.floor(now / 1000) + SESSION_TTL_SECONDS;
  const payload = `${expiresAt}`;
  const signature = sign(payload, secret);
  return `${payload}.${signature}`;
}

export function verifySessionToken(
  token: string | undefined,
  secret: string | undefined,
  now = Date.now()
): boolean {
  if (!token || !secret) {
    return false;
  }

  const [payload, signature, extra] = token.split(".");
  if (!payload || !signature || extra) {
    return false;
  }

  const expiresAt = Number(payload);
  if (!Number.isInteger(expiresAt) || expiresAt * 1000 <= now) {
    return false;
  }

  const expected = sign(payload, secret);
  const actualBuffer = Buffer.from(signature);
  const expectedBuffer = Buffer.from(expected);

  return (
    actualBuffer.length === expectedBuffer.length &&
    timingSafeEqual(actualBuffer, expectedBuffer)
  );
}

function sign(payload: string, secret: string): string {
  return createHmac("sha256", secret).update(payload).digest("base64url");
}
