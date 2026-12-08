import axios from "axios";
import MockAdapter from "axios-mock-adapter";
import { afterEach, beforeEach, expect, test, vi } from "vite-plus/test";

import { ApiError } from "../src/common/Exceptions";
import { DevopnessApiClient } from "../src/DevopnessApiClient";

/**
 * Regression tests for per-client auth state isolation (work order OD-1).
 *
 * Two DevopnessApiClient instances must never share credentials: each client's
 * apiToken, accessToken and token-expiration callback live in state owned by
 * that client and shared only with its own services.
 *
 * All tokens below are synthetic strings built in this file. No real
 * credentials are used and no request ever reaches a real server: every test
 * runs against a mocked axios adapter that fails loudly on unmatched routes.
 */
const API_TOKEN_A = "synthetic-api-token-a";
const API_TOKEN_B = "synthetic-api-token-b";
const API_TOKEN_A_UPDATED = "synthetic-api-token-a-updated";
const API_TOKEN_B_UPDATED = "synthetic-api-token-b-updated";

const base64UrlEncode = (value: string): string => {
  return btoa(value).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
};

const buildJwt = (payload: Record<string, unknown>): string => {
  const header = base64UrlEncode(JSON.stringify({ alg: "none", typ: "JWT" }));
  const body = base64UrlEncode(JSON.stringify(payload));

  return `${header}.${body}.signature`;
};

// access tokens go through the client's min-length validation (>= 100 chars),
// so the payload carries enough claims to clear it
const buildExpiredAccessJwt = (subject: string): string =>
  buildJwt({
    exp: Math.floor(Date.now() / 1000) - 60,
    sub: subject,
    scope: ["server:read", "server:get_status", "application:deploy", "cronjob:read"],
  });

const captureAuthHeaders = (mock: MockAdapter): string[] => {
  const authHeaders: string[] = [];
  mock.onGet("/users/me").reply((config) => {
    authHeaders.push(String(config.headers?.Authorization ?? ""));
    return [200, {}];
  });
  return authHeaders;
};

let reqMock: MockAdapter;

beforeEach(() => {
  // fresh adapter per test; unmatched routes throw instead of reaching a live server
  reqMock = new MockAdapter(axios, { onNoMatch: "throwException" });
});

afterEach(() => {
  // restore the original axios defaults so mock adapters never stack up
  // across tests; each test then re-mocks from a clean baseline
  reqMock.restore();
});

test("A: clients keep independent apiTokens from construction on", () => {
  const clientA = new DevopnessApiClient({ apiToken: API_TOKEN_A });
  const clientB = new DevopnessApiClient({ apiToken: API_TOKEN_B });

  expect(clientA.apiToken).toBe(API_TOKEN_A);
  expect(clientB.apiToken).toBe(API_TOKEN_B);
});

test("B: updating one client's apiToken leaves other clients untouched", () => {
  const clientA = new DevopnessApiClient({ apiToken: API_TOKEN_A });
  const clientB = new DevopnessApiClient({ apiToken: API_TOKEN_B });

  clientA.apiToken = API_TOKEN_A_UPDATED;

  expect(clientA.apiToken).toBe(API_TOKEN_A_UPDATED);
  expect(clientB.apiToken).toBe(API_TOKEN_B);
});

test("C: clients keep independent accessTokens", () => {
  const clientA = new DevopnessApiClient();
  const clientB = new DevopnessApiClient();

  const accessA = buildExpiredAccessJwt("client-a@example.com");
  clientA.accessToken = accessA;

  expect(clientA.accessToken).toBe(accessA);
  expect(clientB.accessToken).toBeUndefined();

  const accessB = buildExpiredAccessJwt("client-b@example.com");
  clientB.accessToken = accessB;

  expect(clientB.accessToken).toBe(accessB);
  expect(clientA.accessToken).toBe(accessA);
});

test("D: a 401 with an expired token fires only the owning client's callback", async () => {
  const clientA = new DevopnessApiClient();
  const clientB = new DevopnessApiClient();

  const callbackA = vi.fn();
  const callbackB = vi.fn();

  clientA.accessToken = buildExpiredAccessJwt("client-a@example.com");
  clientA.onTokenExpired = callbackA;
  clientB.onTokenExpired = callbackB;

  reqMock.onGet("/users/me").replyOnce(401, {});

  await expect(clientA.users.getUserMe()).rejects.toThrow(ApiError);

  expect(callbackA).toHaveBeenCalledTimes(1);
  expect(callbackB).not.toHaveBeenCalled();
});

test("D (reverse): only clientB's callback fires when its request expires", async () => {
  const clientA = new DevopnessApiClient();
  const clientB = new DevopnessApiClient();

  const callbackA = vi.fn();
  const callbackB = vi.fn();

  clientB.accessToken = buildExpiredAccessJwt("client-b@example.com");
  clientA.onTokenExpired = callbackA;
  clientB.onTokenExpired = callbackB;

  reqMock.onGet("/users/me").replyOnce(401, {});

  await expect(clientB.users.getUserMe()).rejects.toThrow(ApiError);

  expect(callbackB).toHaveBeenCalledTimes(1);
  expect(callbackA).not.toHaveBeenCalled();
});

test("E: each client sends its own Authorization header on the wire", async () => {
  const clientA = new DevopnessApiClient({ apiToken: API_TOKEN_A });
  const clientB = new DevopnessApiClient({ apiToken: API_TOKEN_B });

  const authHeaders = captureAuthHeaders(reqMock);

  await clientA.users.getUserMe();
  await clientB.users.getUserMe();

  expect(authHeaders).toEqual([`Bearer ${API_TOKEN_A}`, `Bearer ${API_TOKEN_B}`]);
});

test("F: constructing clientB after clientA does not hijack clientA's token", async () => {
  const clientA = new DevopnessApiClient({ apiToken: API_TOKEN_A });
  const clientB = new DevopnessApiClient({ apiToken: API_TOKEN_B });

  const authHeaders = captureAuthHeaders(reqMock);

  await clientA.users.getUserMe();

  expect(authHeaders).toEqual([`Bearer ${API_TOKEN_A}`]);

  await clientB.users.getUserMe();

  expect(authHeaders).toEqual([`Bearer ${API_TOKEN_A}`, `Bearer ${API_TOKEN_B}`]);
});

test("G: reverse construction order and post-construction mutations stay isolated", async () => {
  const clientB = new DevopnessApiClient({ apiToken: API_TOKEN_B });
  const clientA = new DevopnessApiClient({ apiToken: API_TOKEN_A });

  clientB.apiToken = API_TOKEN_B_UPDATED;
  clientA.accessToken = buildExpiredAccessJwt("client-a@example.com");

  expect(clientA.apiToken).toBe(API_TOKEN_A);
  expect(clientB.apiToken).toBe(API_TOKEN_B_UPDATED);
  expect(clientB.accessToken).toBeUndefined();

  const authHeaders = captureAuthHeaders(reqMock);

  await clientB.users.getUserMe();
  await clientA.users.getUserMe();

  expect(authHeaders).toEqual([`Bearer ${API_TOKEN_B_UPDATED}`, `Bearer ${API_TOKEN_A}`]);
});

test("state ownership: every service of a client shares exactly that client's state", () => {
  const clientA = new DevopnessApiClient({ apiToken: API_TOKEN_A });

  expect(clientA.users.apiToken).toBe(API_TOKEN_A);
  expect(clientA.projects.apiToken).toBe(API_TOKEN_A);
  expect(clientA.users.environments.apiToken).toBe(API_TOKEN_A);
  expect(clientA.projects.environments.apiToken).toBe(API_TOKEN_A);

  const clientB = new DevopnessApiClient({ apiToken: API_TOKEN_B });

  expect(clientB.users.apiToken).toBe(API_TOKEN_B);
  expect(clientB.users.environments.apiToken).toBe(API_TOKEN_B);

  // clientA's services still read clientA's state after clientB exists
  expect(clientA.users.environments.apiToken).toBe(API_TOKEN_A);
});

test("I: access-token-only clients send their own Authorization header", async () => {
  // no apiToken on either client: the Bearer header must come from each
  // client's own accessToken, never from a sibling client's state
  const clientA = new DevopnessApiClient();
  const accessA = buildExpiredAccessJwt("client-a@example.com");
  clientA.accessToken = accessA;

  const clientB = new DevopnessApiClient();
  const accessB = buildExpiredAccessJwt("client-b@example.com");
  clientB.accessToken = accessB;

  // constructing clientB must not have touched clientA's accessToken
  expect(clientA.accessToken).toBe(accessA);

  const authHeaders = captureAuthHeaders(reqMock);

  await clientA.users.getUserMe();
  await clientB.users.getUserMe();

  expect(authHeaders).toEqual([`Bearer ${accessA}`, `Bearer ${accessB}`]);

  // a second request through clientA still carries clientA's own header
  await clientA.users.getUserMe();
  expect(authHeaders).toEqual([`Bearer ${accessA}`, `Bearer ${accessB}`, `Bearer ${accessA}`]);
});
