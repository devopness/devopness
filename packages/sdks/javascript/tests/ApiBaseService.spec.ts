import { AxiosResponse } from "axios";
import { beforeEach, expect, test } from "vite-plus/test";

import { ApiBaseService, ClientState, Configuration } from "../src/services/ApiBaseService";

class TestApiBaseService extends ApiBaseService {
  public hasExpired(response: AxiosResponse | undefined): boolean {
    return this.isTokenExpired(response);
  }
}

let clientState: ClientState;

const base64UrlEncode = (value: string): string => {
  return btoa(value).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
};

const buildJwt = (payload: Record<string, unknown>): string => {
  const header = base64UrlEncode(JSON.stringify({ alg: "none", typ: "JWT" }));
  const body = base64UrlEncode(JSON.stringify(payload));

  return `${header}.${body}.signature`;
};

const buildResponse = (status: number): AxiosResponse => {
  return {
    data: null,
    status,
    statusText: "OK",
    config: {},
    headers: {},
  } as AxiosResponse;
};

beforeEach(() => {
  clientState = new ClientState(new Configuration({}));
});

test("isTokenExpired returns false when there is no access token", () => {
  const service = new TestApiBaseService(clientState);

  expect(service.hasExpired(buildResponse(401))).toBe(false);
});

test("isTokenExpired returns false when the response is not a 401", () => {
  clientState.accessToken = buildJwt({
    exp: Math.floor(Date.now() / 1000) - 60,
  });
  const service = new TestApiBaseService(clientState);

  expect(service.hasExpired(buildResponse(200))).toBe(false);
});

test("isTokenExpired returns true for an expired token", () => {
  clientState.accessToken = buildJwt({
    exp: Math.floor(Date.now() / 1000) - 60,
    sub: "jeferson-oliveira@example.com",
  });
  const service = new TestApiBaseService(clientState);

  expect(service.hasExpired(buildResponse(401))).toBe(true);
});

test("isTokenExpired returns false for a token that is still valid", () => {
  clientState.accessToken = buildJwt({
    exp: Math.floor(Date.now() / 1000) + 3600,
    sub: "jeferson-oliveira@example.com",
  });
  const service = new TestApiBaseService(clientState);

  expect(service.hasExpired(buildResponse(401))).toBe(false);
});

test("isTokenExpired returns false when the token payload cannot be decoded", () => {
  clientState.accessToken = "header.not-base64.signature";
  const service = new TestApiBaseService(clientState);

  expect(service.hasExpired(buildResponse(401))).toBe(false);
});

test("isTokenExpired returns false when the token payload decodes but is not JSON", () => {
  clientState.accessToken = `header.${base64UrlEncode("hello")}.signature`;
  const service = new TestApiBaseService(clientState);

  expect(service.hasExpired(buildResponse(401))).toBe(false);
});
