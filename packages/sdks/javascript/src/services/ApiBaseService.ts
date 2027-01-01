import axios, {
  AxiosError,
  AxiosInstance,
  AxiosRequestConfig,
  AxiosRequestHeaders,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from "axios";
import { ApiError, ArgumentNullException, NetworkError } from "../common/Exceptions";

declare const window: unknown;

const DEFAULT_TIMEOUT_MS = 30000;

export interface ConfigurationOptions {
  apiToken?: string;
  baseURL?: string;
  /** Request timeout in milliseconds. Defaults to 30000 (30 seconds). */
  timeout?: number;
}

export class Configuration implements ConfigurationOptions {
  public apiToken?: string;
  public baseURL = "https://api.devopness.com";
  public timeout = DEFAULT_TIMEOUT_MS;

  constructor(options: ConfigurationOptions) {
    this.apiToken = options.apiToken;
    this.baseURL = options.baseURL || this.baseURL;
    this.timeout = options.timeout ?? this.timeout;
  }
}

/**
 * Per-client configuration and authentication state (API token, access token
 * and token-expiration callback). One `ClientState` is created per
 * `DevopnessApiClient` and shared with every service that client owns, so
 * independent client instances never share credentials.
 */
export class ClientState {
  public configuration: Configuration | undefined;
  public apiToken?: string;
  public accessToken!: string;
  public onTokenExpired!: (accessToken: string) => void;

  constructor(configuration?: Configuration) {
    this.configuration = configuration;
    this.apiToken = configuration?.apiToken;
  }
}

/**
 * Shared legacy state backing direct no-argument service construction and the
 * static `ApiBaseService` accessors. Direct-constructed services keep the
 * pre-isolation semantics: they all share one state slot that is re-seeded
 * from the static `configuration` on every no-argument construction.
 * Client-owned services never touch this state.
 */
let legacyClientState: ClientState | undefined;

const getLegacyClientState = (): ClientState => {
  if (legacyClientState == undefined) {
    legacyClientState = new ClientState();
  }

  return legacyClientState;
};

export class ApiBaseService {
  private api: AxiosInstance;

  // Legacy compatibility surface: a shared state backing direct no-argument
  // service construction and the static accessors below. Direct-constructed
  // services behave exactly as at base 05ccab09 (shared credentials seeded
  // from the static `configuration`); client-owned services are unaffected.

  public static configuration: Configuration;

  private readonly clientState: ClientState;

  private static SDK_VERSION = "0.0.0-development";

  private defaultAxiosSettings: AxiosRequestConfig = {
    timeout: DEFAULT_TIMEOUT_MS,
    responseType: "json",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    withCredentials: false,
  };

  constructor(clientState?: ClientState) {
    const settings = this.defaultAxiosSettings;

    if (clientState == undefined) {
      // legacy no-argument construction: replay the base 05ccab09 constructor
      // exactly — guard on the static configuration, seed the shared legacy
      // state from it (apiToken copied verbatim, including undefined), and
      // snapshot its baseURL
      if (ApiBaseService.configuration == undefined) {
        throw new ArgumentNullException("configuration");
      }

      const legacy = getLegacyClientState();
      legacy.configuration = ApiBaseService.configuration;
      legacy.apiToken = ApiBaseService.configuration.apiToken;

      clientState = legacy;
      settings.baseURL = ApiBaseService.configuration.baseURL;
      settings.timeout = ApiBaseService.configuration.timeout ?? DEFAULT_TIMEOUT_MS;
    } else {
      settings.baseURL = clientState.configuration?.baseURL;
      settings.timeout = clientState.configuration?.timeout ?? DEFAULT_TIMEOUT_MS;
    }

    this.clientState = clientState;

    this.api = axios.create(settings);
    this.setupAxios();
  }

  private setupAxios(): void {
    this.setUserAgent();
    this.setupAxiosRequestInterceptors();
    this.setupAxiosResponseInterceptors();
  }

  private setUserAgent(): void {
    // Firefox is fine with setting the 'User-Agent' header, but Chrome and Safari are not.
    // As we don't want Chrome to raise piles of console logs with the error message:
    // 'Refused to set unsafe header "User-Agent"', we then only set the UA header
    // when the SDK is not being consumed from an app running on a browser foreground.
    // i.e: node.js cli, node.js server side, web workers, ...
    // if a window object is defined then we're very likely on a browser
    // so we don't set a custom User-Agent header
    const runningOnBrowserForeground = typeof window !== "undefined";
    if (!runningOnBrowserForeground) {
      // Setting the `User-Agent` with SDK version so we can track SDK adoption
      // through requests sent through it hitting our API servers
      this.api.defaults.headers.common["User-Agent"] =
        `devopness-sdk-js/${ApiBaseService.SDK_VERSION}`;
    }
  }

  private setupAxiosRequestInterceptors(): void {
    this.api.interceptors.request.use(
      (config: InternalAxiosRequestConfig) => {
        if (!config.headers) {
          config.headers = <AxiosRequestHeaders>{};
        }

        if (this.clientState.apiToken) {
          config.headers.Authorization = `Bearer ${this.clientState.apiToken}`;
        } else if (this.clientState.accessToken) {
          config.headers.Authorization = `Bearer ${this.clientState.accessToken}`;
        } else {
          delete config.headers.Authorization;
        }

        return config;
      },
      (error: AxiosError) => {
        throw error;
      },
    );
  }

  private setupAxiosResponseInterceptors(): void {
    this.api.interceptors.response.use(
      (response: AxiosResponse) => {
        return response;
      },
      (error: AxiosError) => {
        if (this.isTokenExpired(error.response)) {
          // access_token is expired
          this.clientState.onTokenExpired(this.clientState.accessToken);
          // hand the failed request back the same way as every other non-2xx
          // response: returning it here would resolve the request promise
          // with the 401 response, surfacing the auth failure as a success
          throw new ApiError(error);
        }
        if (error.response) {
          // server responded, but with a status code other than 2xx
          throw new ApiError(error);
        } else if (error.request) {
          // no response received. e.g.: client lost internet connection after request has been sent
          throw new NetworkError(error);
        } else {
          // request wasn't sent. e.g: invalid IP/DNS provided as API base URL
          throw new NetworkError(error);
        }
      },
    );
  }

  public static get apiToken(): string | undefined {
    return getLegacyClientState().apiToken;
  }

  public static set apiToken(value: string | undefined) {
    getLegacyClientState().apiToken = value;
  }

  public static get accessToken(): string {
    return getLegacyClientState().accessToken;
  }

  public static set accessToken(value: string) {
    getLegacyClientState().accessToken = value;
  }

  public static set onTokenExpired(callback: (accessToken: string) => void) {
    getLegacyClientState().onTokenExpired = callback;
  }

  public get apiToken(): string | undefined {
    return this.clientState.apiToken;
  }

  public set apiToken(value: string | undefined) {
    this.clientState.apiToken = value;
  }

  public get accessToken(): string {
    return this.clientState.accessToken;
  }

  public set accessToken(value: string) {
    this.clientState.accessToken = value;
  }

  public set onTokenExpired(callback: (accessToken: string) => void) {
    this.clientState.onTokenExpired = callback;
  }

  protected isTokenExpired(response: AxiosResponse | undefined): boolean {
    if (!this.accessToken) {
      return false;
    }

    let decodedToken: Record<string, unknown>;

    try {
      decodedToken = JSON.parse(ApiBaseService.decodeJwtPayload(this.accessToken));
    } catch {
      return false;
    }

    return response?.status === 401 && (decodedToken.exp as number) < new Date().getTime() / 1000;
  }

  /**
   * Decode the JWT payload so we can inspect the `exp` claim in both browser and Node runtimes.
   * This avoids relying on a Node-only JWT helper while still tolerating malformed tokens safely.
   */
  private static decodeJwtPayload(token: string): string {
    try {
      const payload = token.split(".")?.[1];

      if (!payload) {
        return "{}";
      }

      const base64 = payload.replace(/-/g, "+").replace(/_/g, "/");
      const paddingLength = (4 - (base64.length % 4)) % 4;
      const paddedBase64 = base64 + "=".repeat(paddingLength);
      const binary = atob(paddedBase64);

      return decodeURIComponent(
        Array.from(binary, (character) => {
          const hex = character.charCodeAt(0).toString(16);
          return `%${hex.length === 1 ? `0${hex}` : hex}`;
        }).join(""),
      );
    } catch {
      // Malformed or legacy token payloads should not break the axios error path.
      // Treat undecodable tokens as empty payloads and let the 401 handling continue.
      return "{}";
    }
  }

  public baseURL(): string {
    return this.api.defaults.baseURL ? this.api.defaults.baseURL : "";
  }

  protected async post<T, B = undefined>(endpoint: string, data?: B): Promise<AxiosResponse<T>> {
    return this.api.post<T, AxiosResponse<T>, B>(endpoint, data);
  }

  protected async put<T, B = undefined>(endpoint: string, data?: B): Promise<AxiosResponse<T>> {
    return this.api.put<T, AxiosResponse<T>, B>(endpoint, data);
  }

  protected delete<T>(endpoint: string): Promise<AxiosResponse<T>> {
    return this.api.delete<T, AxiosResponse<T>>(endpoint);
  }

  protected get<T>(endpoint: string): Promise<AxiosResponse<T>> {
    return this.api.get<T, AxiosResponse<T>>(endpoint);
  }
}
