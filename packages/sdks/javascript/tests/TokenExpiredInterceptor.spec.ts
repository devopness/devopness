import axios from "axios";
import MockAdapter from "axios-mock-adapter";
import { afterEach, beforeEach, expect, test, vi } from "vite-plus/test";

import { ApiError } from "../src/common/Exceptions";
import { DevopnessApiClient } from "../src/DevopnessApiClient";

/**
 * Regression tests for the expired-token 401 path in the response
 * interceptor (ApiBaseService.setupAxiosResponseInterceptors).
 *
 * A 401 received while the configured access token is expired used to be
 * returned from the interceptor, which resolves the request promise with the
 * failed response — callers saw `ApiResponse { status: 401 }` as a success.
 * The contract under test: the expired-token branch must behave like every
 * other non-2xx path — fire the onTokenExpired callback, then reject the
 * request with ApiError.
 *
 * All tokens are synthetic strings built in this file. No request reaches a
 * real server: every test runs against a mocked axios adapter that fails
 * loudly on unmatched routes.
 */
let reqMock: MockAdapter;

beforeEach(() => {
  reqMock = new MockAdapter(axios, { onNoMatch: "throwException" });
});

afterEach(() => {
  reqMock.restore();
});

const base64UrlEncode = (value: string): string => {
  return btoa(value).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
};

const buildJwt = (payload: string): string => {
  const header = base64UrlEncode(JSON.stringify({ alg: "none", typ: "JWT" }));

  return `${header}.${payload}.signature`;
};

// access tokens go through the client's min-length validation (>= 100 chars),
// so the payloads carry enough claims to clear it
const buildExpiredAccessJwt = (subject: string): string =>
  buildJwt(
    base64UrlEncode(
      JSON.stringify({
        exp: Math.floor(Date.now() / 1000) - 60,
        sub: subject,
        scope: ["server:read", "server:get_status", "application:deploy", "cronjob:read"],
      }),
    ),
  );

const buildUnexpiredAccessJwt = (subject: string): string =>
  buildJwt(
    base64UrlEncode(
      JSON.stringify({
        exp: Math.floor(Date.now() / 1000) + 3600,
        sub: subject,
        scope: ["server:read", "server:get_status", "application:deploy", "cronjob:read"],
      }),
    ),
  );

// decodable base64, but not decodable JSON: the expiry check must fail closed
// (treat the token as not expired) and let the 401 reject as a plain ApiError.
// The payload is long enough to clear the client's min-length token validation.
const buildMalformedAccessJwt = (): string =>
  buildJwt(base64UrlEncode("not json at all ".repeat(6)));

test("a 401 with an expired access token rejects with ApiError after invoking onTokenExpired", async () => {
  const apiClient = new DevopnessApiClient();
  apiClient.accessToken = buildExpiredAccessJwt("expired-user@example.com");
  const onTokenExpired = vi.fn();
  apiClient.onTokenExpired = onTokenExpired;

  reqMock.onGet("/users/me").replyOnce(401, { message: "Unauthenticated." });

  const error = await apiClient.users.getUserMe().catch((caught: unknown) => caught);

  expect(error).toBeInstanceOf(ApiError);
  expect((error as ApiError).status).toBe(401);
  expect(onTokenExpired).toHaveBeenCalledTimes(1);
  expect(onTokenExpired).toHaveBeenCalledWith(apiClient.accessToken);
});

test("a 401 with an unexpired access token rejects with ApiError and never invokes the callback", async () => {
  const apiClient = new DevopnessApiClient();
  apiClient.accessToken = buildUnexpiredAccessJwt("live-user@example.com");
  const onTokenExpired = vi.fn();
  apiClient.onTokenExpired = onTokenExpired;

  reqMock.onGet("/users/me").replyOnce(401, { message: "Unauthenticated." });

  const error = await apiClient.users.getUserMe().catch((caught: unknown) => caught);

  expect(error).toBeInstanceOf(ApiError);
  expect((error as ApiError).status).toBe(401);
  expect(onTokenExpired).not.toHaveBeenCalled();
});

test("a 401 with a malformed access token rejects with ApiError (expiry check fails closed)", async () => {
  const apiClient = new DevopnessApiClient();
  apiClient.accessToken = buildMalformedAccessJwt();
  const onTokenExpired = vi.fn();
  apiClient.onTokenExpired = onTokenExpired;

  reqMock.onGet("/users/me").replyOnce(401, { message: "Unauthenticated." });

  const error = await apiClient.users.getUserMe().catch((caught: unknown) => caught);

  expect(error).toBeInstanceOf(ApiError);
  expect((error as ApiError).status).toBe(401);
  expect(onTokenExpired).not.toHaveBeenCalled();
});
