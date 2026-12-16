import { AxiosResponse } from "axios";
import parseLinkHeader from "parse-link-header";

interface ApiLink {
  page: number;
}

interface ApiLinks {
  first?: ApiLink;
  last?: ApiLink;
  next?: ApiLink;
  prev?: ApiLink;
}

export interface Pagination {
  currentPage: number;
  perPage: number | null;
  pageCount: number;
  hasMoreItems: boolean;
}

export class ApiResponse<T> {
  actionId?: number;
  data: T;
  /** @deprecated Use pagination.pageCount instead. */
  pageCount: number;
  pagination: Pagination;
  status: number;

  constructor(axiosResp: AxiosResponse<T>) {
    this.status = axiosResp.status;
    this.data = axiosResp.data;

    const linkHeader = axiosResp.headers
      ? (parseLinkHeader(axiosResp.headers.link) as ApiLinks | null)
      : null;

    const lastPage = Number(linkHeader?.last?.page) || 1;
    const nextPage = Number(linkHeader?.next?.page) || undefined;
    const prevPage = Number(linkHeader?.prev?.page) || undefined;
    const requestParams = axiosResp.config?.params as { per_page?: number } | undefined;
    const requestUrl = axiosResp.config?.url;
    const perPageFromUrl = requestUrl
      ? Number(new URL(requestUrl, "http://localhost").searchParams.get("per_page"))
      : NaN;
    // Generated services pass per_page in the request URL query, but custom
    // callers may pass it in config.params: accept both.
    const perPage = Number(requestParams?.per_page) || perPageFromUrl || null;

    let currentPage = lastPage;
    if (nextPage) {
      currentPage = nextPage - 1;
    } else if (prevPage) {
      currentPage = prevPage + 1;
    }

    this.pageCount = lastPage;
    this.pagination = {
      currentPage,
      perPage,
      pageCount: lastPage,
      hasMoreItems: Boolean(nextPage),
    };

    if (axiosResp.headers?.["x-devopness-action-id"]) {
      // axios headers are intentionally lower cased, as per https://github.com/axios/axios/issues/413
      this.actionId = Number(axiosResp.headers["x-devopness-action-id"]);
    }
  }
}
