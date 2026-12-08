import axios from "axios";
import MockAdapter from "axios-mock-adapter";
import { afterEach, beforeEach, expect, test, vi } from "vite-plus/test";

import { ApiError, ArgumentNullException } from "../src/common/Exceptions";
import { DevopnessApiClient } from "../src/DevopnessApiClient";
import { UsersApiService } from "../src/api/generated/apis/users-api";
import { UsersEnvironmentsApiService } from "../src/api/generated/apis/users-environments-api";
import { UsersPasswordsApiService } from "../src/api/generated/apis/users-passwords-api";
import { ApiBaseService, ClientState, Configuration } from "../src/services/ApiBaseService";
import { CredentialService } from "../src/services/CredentialService";
import { EnvironmentService } from "../src/services/EnvironmentService";
import { HookService } from "../src/services/HookService";
import { NetworkService } from "../src/services/NetworkService";
import { PipelineService } from "../src/services/PipelineService";
import { ProjectService } from "../src/services/ProjectService";
import { ServiceService } from "../src/services/ServiceService";
import { TeamService } from "../src/services/TeamService";
import { UserService } from "../src/services/UserService";

/**
 * Legacy static compatibility tests for the per-client auth state isolation
 * (work order OD-1, revision 4).
 *
 * Direct no-argument service construction and the `ApiBaseService` static
 * accessors must keep the observable semantics of base commit 05ccab09: one
 * shared legacy state, re-seeded from the static `configuration` on every
 * no-argument construction, read live at request time. Client-owned services
 * never touch that legacy state.
 *
 * All tokens below are synthetic strings built in this file. No real
 * credentials are used and no request ever reaches a real server: every test
 * runs against a mocked axios adapter that fails loudly on unmatched routes.
 */
const API_TOKEN_A = "synthetic-api-token-a";
const API_TOKEN_B = "synthetic-api-token-b";
const API_TOKEN_A_UPDATED = "synthetic-api-token-a-updated";
const LEGACY_OVERRIDE = "synthetic-legacy-override";
const LEGACY_ACCESS = "synthetic-legacy-access";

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

let reqMock: MockAdapter;

// reset the shared legacy surface so every test starts from the base
// "nothing configured" state regardless of execution order
const clearLegacyState = (): void => {
  delete (ApiBaseService as unknown as { configuration?: Configuration }).configuration;
  ApiBaseService.apiToken = undefined;
  ApiBaseService.accessToken = undefined as unknown as string;
  ApiBaseService.onTokenExpired = undefined as unknown as (accessToken: string) => void;
};

beforeEach(() => {
  // fresh adapter per test; unmatched routes throw instead of reaching a live server
  reqMock = new MockAdapter(axios, { onNoMatch: "throwException" });
  clearLegacyState();
});

afterEach(() => {
  // restore the original axios defaults so mock adapters never stack up
  // across tests; each test then re-mocks from a clean baseline
  reqMock.restore();
});

test("J: no-argument construction guards on the static configuration, then succeeds", () => {
  // no configuration assigned: base-exact guard fires
  expect(() => new ApiBaseService()).toThrow(ArgumentNullException);
  expect(() => new ApiBaseService()).toThrow(/configuration/);

  ApiBaseService.configuration = new Configuration({ apiToken: "legacy-test-token" });

  const service = new ApiBaseService();
  expect(service).toBeInstanceOf(ApiBaseService);
  expect(service.baseURL()).toBe("https://api.devopness.com");
  expect(ApiBaseService.apiToken).toBe("legacy-test-token");

  // representative generated services construct without arguments too
  expect(new UsersApiService()).toBeInstanceOf(UsersApiService);
  expect(new UsersEnvironmentsApiService()).toBeInstanceOf(UsersEnvironmentsApiService);
  expect(new UsersPasswordsApiService()).toBeInstanceOf(UsersPasswordsApiService);
});

test("K: client construction syncs the static apiToken immediately and legacy services use it", async () => {
  new DevopnessApiClient({
    apiToken: API_TOKEN_A,
    baseURL: "https://custom.example",
  });

  // immediately after construction, before any service is constructed
  expect(ApiBaseService.apiToken).toBe(API_TOKEN_A);

  const service = new UsersApiService();
  const authHeaders: string[] = [];
  reqMock.onGet("/users/me").reply((config) => {
    authHeaders.push(String(config.headers?.Authorization ?? ""));
    return [200, {}];
  });

  await service.getUserMe();

  expect(authHeaders).toEqual([`Bearer ${API_TOKEN_A}`]);
  expect(service.baseURL()).toBe("https://custom.example");
});

test("K2: constructing a tokenless client overwrites a static token override with undefined", () => {
  ApiBaseService.apiToken = LEGACY_OVERRIDE;

  new DevopnessApiClient({});

  expect(ApiBaseService.apiToken).toBeUndefined();
});

test("L1: a later client re-seeds the shared legacy state used by earlier direct services", async () => {
  const clientA = new DevopnessApiClient({ apiToken: API_TOKEN_A });
  const legacyService = new UsersApiService();

  // base-identical shared-legacy semantics: the newest client wins the slot
  new DevopnessApiClient({ apiToken: API_TOKEN_B });

  expect(ApiBaseService.apiToken).toBe(API_TOKEN_B);

  const authHeaders: string[] = [];
  reqMock.onGet("/users/me").reply((config) => {
    authHeaders.push(String(config.headers?.Authorization ?? ""));
    return [200, {}];
  });

  await legacyService.getUserMe();
  expect(authHeaders).toEqual([`Bearer ${API_TOKEN_B}`]);

  // the client-owned service still uses clientA's own state
  await clientA.users.getUserMe();
  expect(authHeaders).toEqual([`Bearer ${API_TOKEN_B}`, `Bearer ${API_TOKEN_A}`]);

  expect(clientA.apiToken).toBe(API_TOKEN_A);
});

test("L2: a direct service constructed after clientB uses clientB's token", async () => {
  new DevopnessApiClient({ apiToken: API_TOKEN_B });

  const legacyService = new UsersApiService();

  const authHeaders: string[] = [];
  reqMock.onGet("/users/me").reply((config) => {
    authHeaders.push(String(config.headers?.Authorization ?? ""));
    return [200, {}];
  });

  await legacyService.getUserMe();

  expect(authHeaders).toEqual([`Bearer ${API_TOKEN_B}`]);
});

test("M1: assigning the static configuration alone does not sync the token", () => {
  ApiBaseService.configuration = new Configuration({ apiToken: API_TOKEN_A });

  new UsersApiService(); // construction syncs the slot from C1

  ApiBaseService.configuration = new Configuration({ apiToken: API_TOKEN_B });

  // configuration assignment alone never syncs: the getter still returns X
  expect(ApiBaseService.apiToken).toBe(API_TOKEN_A);
});

test("M2: the next direct construction syncs, and earlier services follow live", async () => {
  ApiBaseService.configuration = new Configuration({ apiToken: API_TOKEN_A });
  const first = new UsersApiService();

  ApiBaseService.configuration = new Configuration({ apiToken: API_TOKEN_B });
  expect(ApiBaseService.apiToken).toBe(API_TOKEN_A); // not synced yet

  const second = new UsersApiService(); // construction syncs from C2

  const authHeaders: string[] = [];
  reqMock.onGet("/users/me").reply((config) => {
    authHeaders.push(String(config.headers?.Authorization ?? ""));
    return [200, {}];
  });

  await second.getUserMe();
  await first.getUserMe();

  // both send Y: the first service reads the shared slot live at request time
  expect(authHeaders).toEqual([`Bearer ${API_TOKEN_B}`, `Bearer ${API_TOKEN_B}`]);
});

test("M3: with a tokenless configuration, direct services send no Authorization header", async () => {
  ApiBaseService.configuration = new Configuration({ apiToken: API_TOKEN_A });
  const first = new UsersApiService();

  ApiBaseService.configuration = new Configuration({}); // tokenless C3
  const third = new UsersApiService();
  expect(ApiBaseService.apiToken).toBeUndefined();

  const authHeaders: string[] = [];
  reqMock.onGet("/users/me").reply((config) => {
    authHeaders.push(String(config.headers?.Authorization ?? ""));
    return [200, {}];
  });

  await first.getUserMe();
  await third.getUserMe();

  // the interceptor deletes the header when both legacy slots are empty,
  // even if Axios defaults or prior headers could leave one behind
  expect(authHeaders).toEqual(["", ""]);
});

test("N1: a static token override is live until the next construction resets it", async () => {
  ApiBaseService.configuration = new Configuration({ apiToken: API_TOKEN_A });
  const legacyService = new UsersApiService();

  ApiBaseService.apiToken = LEGACY_OVERRIDE;

  const authHeaders: string[] = [];
  reqMock.onGet("/users/me").reply((config) => {
    authHeaders.push(String(config.headers?.Authorization ?? ""));
    return [200, {}];
  });

  await legacyService.getUserMe();

  // no construction in between: the override is read live
  expect(authHeaders).toEqual([`Bearer ${LEGACY_OVERRIDE}`]);
});

test("N2: the next direct construction re-syncs and earlier services revert", async () => {
  ApiBaseService.configuration = new Configuration({ apiToken: API_TOKEN_A });
  const first = new UsersApiService();

  ApiBaseService.apiToken = LEGACY_OVERRIDE;

  // configuration still points at C1 (apiToken X), so construction resets the slot
  const second = new UsersApiService();
  expect(ApiBaseService.apiToken).toBe(API_TOKEN_A);

  const authHeaders: string[] = [];
  reqMock.onGet("/users/me").reply((config) => {
    authHeaders.push(String(config.headers?.Authorization ?? ""));
    return [200, {}];
  });

  await first.getUserMe();
  await second.getUserMe();

  expect(authHeaders).toEqual([`Bearer ${API_TOKEN_A}`, `Bearer ${API_TOKEN_A}`]);
});

test("O: legacy accessToken requests, apiToken precedence, and the legacy expiry callback", async () => {
  const expired = buildExpiredAccessJwt("legacy-user@example.com");
  ApiBaseService.configuration = new Configuration({});
  ApiBaseService.accessToken = expired;

  let nextStatus = 200;
  const authHeaders: string[] = [];
  reqMock.onGet("/users/me").reply((config) => {
    authHeaders.push(String(config.headers?.Authorization ?? ""));
    return [nextStatus, {}];
  });

  const legacyService = new UsersApiService();

  // accessToken-only: the Bearer header comes from the legacy accessToken slot
  await legacyService.getUserMe();
  expect(authHeaders).toEqual([`Bearer ${expired}`]);

  // apiToken wins when both slots are set
  ApiBaseService.apiToken = API_TOKEN_A;
  await legacyService.getUserMe();
  expect(authHeaders).toEqual([`Bearer ${expired}`, `Bearer ${API_TOKEN_A}`]);

  // a 401 with an expired legacy accessToken fires the legacy callback
  const legacyCallback = vi.fn();
  ApiBaseService.apiToken = undefined;
  ApiBaseService.onTokenExpired = legacyCallback;
  nextStatus = 401;

  // the expired-token 401 rejects with ApiError like every other non-2xx response
  await expect(legacyService.getUserMe()).rejects.toThrow(ApiError);

  expect(legacyCallback).toHaveBeenCalledTimes(1);
  expect(legacyCallback).toHaveBeenCalledWith(expired);

  // base failure mode preserved: with no callback set the 401 rejects with a TypeError
  ApiBaseService.onTokenExpired = undefined as unknown as (accessToken: string) => void;
  await expect(legacyService.getUserMe()).rejects.toThrow(TypeError);

  // client callbacks never fire for legacy expiry: the client owns its own state
  const client = new DevopnessApiClient();
  const clientCallback = vi.fn();
  client.onTokenExpired = clientCallback;

  await expect(client.users.getUserMe()).rejects.toThrow();
  expect(clientCallback).not.toHaveBeenCalled();
  expect(legacyCallback).toHaveBeenCalledTimes(1);
});

test("P1: a frozen configuration supports read-only legacy construction", () => {
  const frozen = Object.freeze(new Configuration({ apiToken: "synthetic-frozen-token" }));
  ApiBaseService.configuration = frozen;

  // direct services only — no modern client is constructed in this test
  const service = new UsersApiService();

  expect(ApiBaseService.apiToken).toBe("synthetic-frozen-token");
  expect(service.baseURL()).toBe("https://api.devopness.com");

  // construction and sync only read the frozen object: field-identical
  expect(Object.isFrozen(frozen)).toBe(true);
  expect(frozen).toEqual(new Configuration({ apiToken: "synthetic-frozen-token" }));
});

test("P2: client construction replaces the static configuration with a fresh object", () => {
  const original = new Configuration({ apiToken: API_TOKEN_A });
  ApiBaseService.configuration = original;

  new DevopnessApiClient({ apiToken: API_TOKEN_A, baseURL: "https://custom.example" });

  // the static now references a different, fresh Configuration
  expect(ApiBaseService.configuration).not.toBe(original);
  expect(ApiBaseService.configuration).toEqual(
    new Configuration({ apiToken: API_TOKEN_A, baseURL: "https://custom.example" }),
  );

  // the previous object was not mutated in place
  expect(original.apiToken).toBe(API_TOKEN_A);
  expect(original.baseURL).toBe("https://api.devopness.com");
});

test("P3: clients reflect their tokens in the static getter but never write the other legacy slots", () => {
  ApiBaseService.accessToken = LEGACY_ACCESS;
  const legacyCallback = (): void => undefined;
  ApiBaseService.onTokenExpired = legacyCallback;

  const clientA = new DevopnessApiClient({ apiToken: API_TOKEN_A });
  expect(ApiBaseService.apiToken).toBe(API_TOKEN_A);

  const clientB = new DevopnessApiClient({});
  expect(ApiBaseService.apiToken).toBeUndefined(); // K2 semantics: undefined overwrite

  // a client mutation writes no legacy slot
  clientA.apiToken = API_TOKEN_A_UPDATED;
  expect(ApiBaseService.apiToken).toBeUndefined();

  // accessToken and onTokenExpired slots are never written by clients.
  // onTokenExpired is a set-only accessor (base-identical), so it cannot be
  // read back — reading it yields undefined exactly as at base 05ccab09.
  expect(ApiBaseService.accessToken).toBe(LEGACY_ACCESS);
  expect(ApiBaseService.onTokenExpired).toBeUndefined();

  // clientA's own state never changed
  expect(clientA.apiToken).toBe(API_TOKEN_A_UPDATED);
  expect(clientA.users.apiToken).toBe(API_TOKEN_A_UPDATED);
  expect(clientB.apiToken).toBeUndefined();
});

test("Q: static property descriptors keep their public shapes", () => {
  // (re)create the field: the shared beforeEach deletes it for a clean start,
  // and assignment must bring it back as a plain writable data property
  ApiBaseService.configuration = new Configuration({});

  // configuration stays a plain writable data field
  const configurationDescriptor = Object.getOwnPropertyDescriptor(ApiBaseService, "configuration");
  expect(configurationDescriptor).toBeDefined();
  expect(configurationDescriptor?.get).toBeUndefined();
  expect(configurationDescriptor?.set).toBeUndefined();
  expect(configurationDescriptor?.writable).toBe(true);
  expect(configurationDescriptor?.enumerable).toBe(true);
  expect(configurationDescriptor?.configurable).toBe(true);

  // apiToken and accessToken keep accessor (get+set) descriptors
  const apiTokenDescriptor = Object.getOwnPropertyDescriptor(ApiBaseService, "apiToken");
  expect(apiTokenDescriptor?.get).toBeInstanceOf(Function);
  expect(apiTokenDescriptor?.set).toBeInstanceOf(Function);

  const accessTokenDescriptor = Object.getOwnPropertyDescriptor(ApiBaseService, "accessToken");
  expect(accessTokenDescriptor?.get).toBeInstanceOf(Function);
  expect(accessTokenDescriptor?.set).toBeInstanceOf(Function);

  // onTokenExpired keeps its set-only accessor
  const onTokenExpiredDescriptor = Object.getOwnPropertyDescriptor(
    ApiBaseService,
    "onTokenExpired",
  );
  expect(onTokenExpiredDescriptor?.get).toBeUndefined();
  expect(onTokenExpiredDescriptor?.set).toBeInstanceOf(Function);
});

test("R: legacy live reads, modern isolation, and empty-slot header deletion", async () => {
  // a modern client's requests never read legacy credentials: seed the
  // legacy slots AFTER client construction and request through the client
  const clientA = new DevopnessApiClient({ apiToken: API_TOKEN_A });
  ApiBaseService.apiToken = "synthetic-legacy-only-token";
  ApiBaseService.accessToken = LEGACY_ACCESS;

  let nextStatus = 200;
  const authHeaders: string[] = [];
  reqMock.onGet("/users/me").reply((config) => {
    authHeaders.push(String(config.headers?.Authorization ?? ""));
    return [nextStatus, {}];
  });

  await clientA.users.getUserMe();
  expect(authHeaders).toEqual([`Bearer ${API_TOKEN_A}`]);

  // legacy services read the shared legacy slots live at request time
  // (construction itself re-syncs the slot from the static configuration —
  // base-exact — so the live override is set after construction)
  const legacyService = new UsersApiService();
  ApiBaseService.apiToken = "synthetic-legacy-only-token";
  await legacyService.getUserMe();
  expect(authHeaders).toEqual([`Bearer ${API_TOKEN_A}`, `Bearer synthetic-legacy-only-token`]);

  // both legacy slots empty: the Authorization header is absent (deleted)
  ApiBaseService.apiToken = undefined;
  ApiBaseService.accessToken = undefined as unknown as string;
  await legacyService.getUserMe();
  expect(authHeaders).toEqual([`Bearer ${API_TOKEN_A}`, `Bearer synthetic-legacy-only-token`, ""]);

  // clientB changes the legacy state but never mutates clientA's ClientState
  const stateA = (clientA as unknown as { clientState: ClientState }).clientState;
  expect(stateA.apiToken).toBe(API_TOKEN_A);

  new DevopnessApiClient({ apiToken: API_TOKEN_B });
  ApiBaseService.apiToken = LEGACY_OVERRIDE;

  expect(ApiBaseService.apiToken).toBe(LEGACY_OVERRIDE);
  expect((clientA as unknown as { clientState: ClientState }).clientState).toBe(stateA);
  expect(stateA.apiToken).toBe(API_TOKEN_A);
});

test("S: a legacy expiry callback stays functional after modern client construction", async () => {
  // the legacy callback is installed BEFORE any modern client exists, and the
  // legacy direct service is constructed AFTER both clients — the callback
  // must still fire, exactly as it would at base 05ccab09
  const expired = buildExpiredAccessJwt("legacy-user@example.com");
  ApiBaseService.configuration = new Configuration({ apiToken: API_TOKEN_A });
  ApiBaseService.accessToken = expired;

  const legacyCallback = vi.fn();
  ApiBaseService.onTokenExpired = legacyCallback;

  const clientA = new DevopnessApiClient({
    apiToken: API_TOKEN_A,
    baseURL: "https://custom.example",
  });
  const clientB = new DevopnessApiClient({ apiToken: API_TOKEN_B });
  const clientCallback = vi.fn();
  clientA.onTokenExpired = clientCallback;
  clientB.onTokenExpired = clientCallback;

  // constructed after the clients: it uses the shared legacy slots the
  // clients re-seeded (apiToken from the static configuration) — and the
  // legacy accessToken and expiry callback they never touched
  const legacyService = new UsersApiService();

  reqMock.onGet("/users/me").reply(() => [401, {}]);

  // the expired-token 401 rejects with ApiError like every other non-2xx response
  await expect(legacyService.getUserMe()).rejects.toThrow(ApiError);

  // the ORIGINAL legacy callback fired, with the legacy access token
  expect(legacyCallback).toHaveBeenCalledTimes(1);
  expect(legacyCallback).toHaveBeenCalledWith(expired);

  // the modern clients' own callbacks never fire: the legacy expiry belongs
  // to the legacy state alone
  expect(clientCallback).not.toHaveBeenCalled();
});

test("T: every hand-written public service guards, then constructs, with no arguments", () => {
  const publicServices: Array<[string, new () => unknown]> = [
    ["CredentialService", CredentialService],
    ["EnvironmentService", EnvironmentService],
    ["HookService", HookService],
    ["NetworkService", NetworkService],
    ["PipelineService", PipelineService],
    ["ProjectService", ProjectService],
    ["ServiceService", ServiceService],
    ["TeamService", TeamService],
    ["UserService", UserService],
  ];

  // no configuration assigned: every public service throws the base-exact
  // guard instead of constructing half-configured
  for (const [name, Service] of publicServices) {
    expect(() => new Service(), `new ${name}() before configuration`).toThrow(
      ArgumentNullException,
    );
    expect(() => new Service(), `new ${name}() message`).toThrow(/configuration/);
  }

  // legacy configuration initialized once: all nine construct successfully
  ApiBaseService.configuration = new Configuration({ apiToken: API_TOKEN_A });
  for (const [name, Service] of publicServices) {
    expect(new Service(), `new ${name}() after configuration`).toBeInstanceOf(Service);
  }
});
