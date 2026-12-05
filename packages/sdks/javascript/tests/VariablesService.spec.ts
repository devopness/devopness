import { beforeEach, expect, test } from "vite-plus/test";
import axios from "axios";
import MockAdapter from "axios-mock-adapter";

import { DevopnessApiClient } from "../src/DevopnessApiClient";

const reqMock = new MockAdapter(axios);

beforeEach(() => {
  reqMock.reset();
});

test("listVariablesByResourceType preserves an explicit false query parameter", async () => {
  const apiClient = new DevopnessApiClient();

  reqMock.onGet().reply(200, []);

  await apiClient.variables.listVariablesByResourceType(
    123,
    "project",
    undefined,
    undefined,
    false,
  );

  const request = reqMock.history.get[reqMock.history.get.length - 1];

  expect(request.url).toContain("include_virtual_variables=false");
});

test("listVariablesByResourceType preserves an explicit true query parameter", async () => {
  const apiClient = new DevopnessApiClient();

  reqMock.onGet().reply(200, []);

  await apiClient.variables.listVariablesByResourceType(123, "project", undefined, undefined, true);

  const request = reqMock.history.get[reqMock.history.get.length - 1];

  expect(request.url).toContain("include_virtual_variables=true");
});

test("listVariablesByResourceType omits unset query parameters", async () => {
  const apiClient = new DevopnessApiClient();

  reqMock.onGet().reply(200, []);

  await apiClient.variables.listVariablesByResourceType(123, "project");

  const request = reqMock.history.get[reqMock.history.get.length - 1];

  expect(request.url).not.toContain("include_virtual_variables");
});
