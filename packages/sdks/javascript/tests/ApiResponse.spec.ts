import { AxiosResponse, AxiosRequestConfig } from "axios";
import { ApiResponse } from "../src/common/ApiResponse";

test("ApiResponse has the correct pageCount value", () => {
  const baseUrl = "https://test.com/path";
  const expectedPageCount = 7;

  const axiosResponse = {
    data: null,
    status: 200,
    statusText: "OK",
    config: {} as AxiosRequestConfig,
    headers: {
      link: `<${baseUrl}?page=1>; rel="first", <${baseUrl}?page=${expectedPageCount}>; rel="last"`,
    },
  } as AxiosResponse<null>;

  const response = new ApiResponse<null>(axiosResponse);

  expect(response.pageCount).toBe(expectedPageCount);
});

test("ApiResponse do not fail if no header is present", () => {
  const axiosResponse = {
    data: null,
    status: 200,
    statusText: "OK",
    config: {} as AxiosRequestConfig,
    headers: {},
  } as AxiosResponse<null>;

  const response = new ApiResponse<null>(axiosResponse);

  expect(response.actionId).toBe(undefined);
  expect(response.pageCount).toBe(1);
});

test("If no have last link, expect pageCount to be 1", () => {
  const axiosResponse = {
    data: null,
    status: 200,
    statusText: "OK",
    config: {} as AxiosRequestConfig,
    headers: {
      link: `<https://test.com/path?page=1>; rel="first"`,
    },
  } as AxiosResponse<null>;

  const response = new ApiResponse<null>(axiosResponse);

  expect(response.pageCount).toBe(1);
});

test("ApiResponse do not fail if headers is undefined", () => {
  const axiosResponse = {
    data: null,
    status: 200,
  } as AxiosResponse<null>;

  const response = new ApiResponse<null>(axiosResponse);

  expect(response).toBeDefined();
});

test("ApiResponse has the correct action id value", () => {
  const axiosResponse = {
    data: null,
    status: 200,
    statusText: "OK",
    config: {} as AxiosRequestConfig,
    headers: {
      "x-devopness-action-id": "54321",
    },
  } as AxiosResponse<null>;

  const response = new ApiResponse<null>(axiosResponse);

  expect(response.actionId).toBe(54321);
});

const buildResponse = (link?: string, perPage?: number): AxiosResponse<null> =>
  ({
    data: null,
    status: 200,
    statusText: "OK",
    config: {
      params: perPage === undefined ? {} : { per_page: perPage },
    } as AxiosRequestConfig,
    headers: link ? { link } : {},
  }) as AxiosResponse<null>;

const pageLink = (page: number) => `https://test.com/path?page=${page}`;

test("ApiResponse reads per_page from the request URL", () => {
  const axiosResponse = {
    data: null,
    status: 200,
    statusText: "OK",
    config: {
      url: "https://test.com/path?page=2&per_page=20",
    } as AxiosRequestConfig,
    headers: {
      link: `<${pageLink(1)}>; rel="first", <${pageLink(1)}>; rel="prev", <${pageLink(3)}>; rel="next", <${pageLink(5)}>; rel="last"`,
    },
  } as AxiosResponse<null>;

  const response = new ApiResponse<null>(axiosResponse);

  expect(response.pagination.perPage).toBe(20);
});

test("ApiResponse exposes pagination on the first page", () => {
  const response = new ApiResponse<null>(
    buildResponse(
      `<${pageLink(1)}>; rel="first", <${pageLink(2)}>; rel="next", <${pageLink(5)}>; rel="last"`,
      15,
    ),
  );

  expect(response.pageCount).toBe(5);
  expect(response.pagination).toEqual({
    currentPage: 1,
    perPage: 15,
    pageCount: 5,
    hasMoreItems: true,
  });
});

test("ApiResponse exposes pagination on a middle page", () => {
  const response = new ApiResponse<null>(
    buildResponse(
      `<${pageLink(1)}>; rel="first", <${pageLink(1)}>; rel="prev", <${pageLink(3)}>; rel="next", <${pageLink(5)}>; rel="last"`,
    ),
  );

  expect(response.pagination).toEqual({
    currentPage: 2,
    perPage: null,
    pageCount: 5,
    hasMoreItems: true,
  });
});

test("ApiResponse exposes pagination on the last page", () => {
  const response = new ApiResponse<null>(
    buildResponse(
      `<${pageLink(1)}>; rel="first", <${pageLink(4)}>; rel="prev", <${pageLink(5)}>; rel="last"`,
    ),
  );

  expect(response.pagination).toEqual({
    currentPage: 5,
    perPage: null,
    pageCount: 5,
    hasMoreItems: false,
  });
});

test("ApiResponse exposes pagination on a single page", () => {
  const response = new ApiResponse<null>(
    buildResponse(`<${pageLink(1)}>; rel="first", <${pageLink(1)}>; rel="last"`),
  );

  expect(response.pagination).toEqual({
    currentPage: 1,
    perPage: null,
    pageCount: 1,
    hasMoreItems: false,
  });
});

test("ApiResponse exposes default pagination without Link header", () => {
  const response = new ApiResponse<null>(buildResponse());

  expect(response.pagination).toEqual({
    currentPage: 1,
    perPage: null,
    pageCount: 1,
    hasMoreItems: false,
  });
});
