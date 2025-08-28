import type { SdkExceptions } from '@devopness/sdk-js'
import { ApiResponse } from '@devopness/sdk-js'
import { ApiBaseService } from '@devopness/sdk-js/dist/services'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import { useHandleApiMutate } from '../handleApiMutate'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'
import { isDefined } from 'src/utils/type-guards'

enum UsersPersonalAccessTokenStatus {
  ACTIVE = 'active',
  EXPIRED = 'expired',
  REVOKED = 'revoked',
}

enum UserPersonalAccessTokenAllowedExpiration {
  SEVEN_DAYS = '7 days',
  FOURTEEN_DAYS = '14 days',
  THIRTY_DAYS = '30 days',
  SIXTY_DAYS = '60 days',
  NINETY_DAYS = '90 days',
}

/**
 * The recommended expiration time for User Personal Access Tokens.
 */
const USER_PERSONAL_ACCESS_TOKEN_RECOMMENDED_EXPIRATION =
  UserPersonalAccessTokenAllowedExpiration.THIRTY_DAYS

interface UserPersonalAccessToken {
  /**
   * Unique identifier of the User Personal Access Token
   *
   * @type {UUID}
   */
  id: string

  /** Name of the User Personal Access Token */
  name: string

  /** The plain text value of the User Personal Access Token */
  token?: string | null

  /** Status of the User Personal Access Token */
  status: UsersPersonalAccessTokenStatus

  /** ID of the User who owns the Token */
  user_id: string

  /** Last time the Token was used */
  last_used_at: string

  /** Expiration date of the Token */
  expires_at: string

  /** Revocation date of the Token */
  revoked_at: string | null

  /** Last time the Token was updated */
  updated_at: string

  /** Creation date of the Token */
  created_at: string
}

class UsersPersonalAccessTokenService extends ApiBaseService {
  async getTokens() {
    const r = await this.get<UserPersonalAccessToken[]>(`/users/tokens`)

    return new ApiResponse(r)
  }

  async createToken(
    name: string,
    expiresIn: UserPersonalAccessTokenAllowedExpiration
  ) {
    const r = await this.post<UserPersonalAccessToken, object>(
      `/users/tokens`,
      {
        name,
        expires_in: expiresIn,
      }
    )

    return new ApiResponse(r)
  }

  async getToken(tokenId: string) {
    const r = await this.get<UserPersonalAccessToken>(
      `/users/tokens/${tokenId}`
    )

    return new ApiResponse(r)
  }

  async renewToken(
    tokenId: string,
    expiresIn: UserPersonalAccessTokenAllowedExpiration
  ) {
    const r = await this.post<UserPersonalAccessToken, object>(
      `/users/tokens/${tokenId}/renew`,
      {
        id: tokenId,
        expires_in: expiresIn,
      }
    )

    return new ApiResponse(r)
  }

  async revokeToken(tokenId: string) {
    const r = await this.delete<void>(`/users/tokens/${tokenId}/revoke`)

    return new ApiResponse(r)
  }
}

const tokenService = new UsersPersonalAccessTokenService()

const tokenFetcher = (tokenId: string) => tokenService.getToken(tokenId)
const tokensFetcher = () => tokenService.getTokens()

type UseUserTokensProps<
  T = Awaited<ReturnType<typeof tokenFetcher | typeof tokensFetcher>>,
> = {
  shouldFetch?: boolean
  tokenId?: string
  swrOptions?: SWRConfiguration<
    T | Awaited<ReturnType<typeof tokenFetcher | typeof tokensFetcher>>
  >
}

const useUserTokens = <
  T = Awaited<ReturnType<typeof tokenFetcher | typeof tokensFetcher>>,
>({
  shouldFetch = true,
  tokenId,
  swrOptions = {},
}: UseUserTokensProps<T>) => {
  const { apiMutate, isMutating } = useHandleApiMutate()

  const { data, error } = useSWR<
    T | Awaited<ReturnType<typeof tokenFetcher | typeof tokensFetcher>>
  >(
    handleFetchSWR(shouldFetch, 'user/tokens'),
    tokenId ? () => tokenFetcher(tokenId) : tokensFetcher,
    swrOptions
  )

  const result = ((
    data as Awaited<ReturnType<typeof tokenFetcher | typeof tokensFetcher>>
  )?.data ?? []) as T

  /**
   * Creates a new personal access token for the currently logged in user.
   *
   * @param {string} name The name of the token.
   * @param {UserPersonalAccessTokenAllowedExpiration} expiresIn The length of time the token will be valid for in days.
   */
  const create = async (
    {
      name,
      expiresIn,
    }: { name: string; expiresIn: UserPersonalAccessTokenAllowedExpiration },
    callbackSuccess: (response: ApiResponse<UserPersonalAccessToken>) => void,
    callbackError?: (error: SdkExceptions.ErrorResponseData) => void
  ) => {
    apiMutate(
      () => tokenService.createToken(name, expiresIn),
      callbackSuccess,
      callbackError
    )
  }

  /**
   * Renew a personal access token for the currently logged in user.
   *
   * @param {string} tokenId The ID of the token to renew.
   * @param {UserPersonalAccessTokenAllowedExpiration} expiresIn The length of time the token will be valid for in days.
   */
  const renew = async (
    {
      tokenId,
      expiresIn,
    }: {
      tokenId?: string
      expiresIn: UserPersonalAccessTokenAllowedExpiration
    },
    callbackSuccess: (response: ApiResponse<UserPersonalAccessToken>) => void,
    callbackError?: (error: SdkExceptions.ErrorResponseData) => void
  ) => {
    if (!isDefined(tokenId)) return

    apiMutate(
      () => tokenService.renewToken(tokenId, expiresIn),
      callbackSuccess,
      callbackError
    )
  }

  /**
   * Revoke a personal access token for the currently logged in user.
   *
   * @param {string} tokenId The ID of the token to revoke.
   */
  const revoke = async (
    tokenId: string,
    callbackSuccess: (response: ApiResponse<void>) => void,
    callbackError?: (error: SdkExceptions.ErrorResponseData) => void
  ) => {
    if (!isDefined(tokenId)) return

    apiMutate(
      () => tokenService.revokeToken(tokenId),
      callbackSuccess,
      callbackError
    )
  }

  return {
    error,
    isError: !!error,
    isLoading: !error && !data,
    data: result,
    isMutating,
    create,
    renew,
    revoke,
  }
}

export {
  useUserTokens,
  UsersPersonalAccessTokenStatus,
  UserPersonalAccessTokenAllowedExpiration,
  USER_PERSONAL_ACCESS_TOKEN_RECOMMENDED_EXPIRATION,
}
export type { UserPersonalAccessToken }
