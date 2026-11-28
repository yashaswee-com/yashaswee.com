import assert from "node:assert/strict";
import test from "node:test";

import {
  AuthenticationService,
  HmacSessionIssuer,
  PasswordCredentialVerifier,
} from "@/lib/auth/authentication";
import { verifySessionToken } from "@/lib/auth/session";

test("authentication issues a verifiable expiring token", () => {
  const secret = "test-secret";
  const service = new AuthenticationService(
    new PasswordCredentialVerifier(secret),
    new HmacSessionIssuer(secret)
  );

  const token = service.authenticate(secret);
  assert.ok(token);
  assert.equal(verifySessionToken(token, secret), true);
  assert.equal(service.authenticate("wrong"), null);
});

test("expired tokens are rejected", () => {
  const secret = "test-secret";
  const token = new HmacSessionIssuer(secret).issue();
  assert.equal(verifySessionToken(token, secret, Date.now() + 4_000_000), false);
});
