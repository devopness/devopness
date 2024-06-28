/* eslint import/group-exports: 0 */

declare module '@devopness/sdk-js' {
  export * from '@devopness/sdk-js/dist/DevopnessApiClient'
  export * from '@devopness/sdk-js/dist/common/ApiResponse'
  export * as SdkModels from '@devopness/sdk-js/dist/api/generated/models'
  export * as SdkServices from '@devopness/sdk-js/dist/services'

  export namespace SdkExceptions {
    export declare class SdkError extends Error {}
    /**
     * TODO: Remove this type when API type is fixed to show current error shape
     *
     * @see {@link https://github.com/devopness/devopness/blob/575dc3b69582a4737ff35fe3f92eb9410e2394a7/packages/sdks/javascript/src/common/Exceptions.ts#L14 ErrorResponseData}
     * @see {@link https://api-docs.devopness.com/#tag/API-Reference/Errors Errors}
     */
    export interface ErrorResponseData extends Pick<Error, 'stack'> {
      message: string | undefined
      errors?: Record<string, Array<string>>
      status?: number
    }

    /**
     * TODO: Remove this type when API type is fixed to show current error shape
     *
     * @see {@link https://github.com/devopness/devopness/blob/575dc3b69582a4737ff35fe3f92eb9410e2394a7/packages/sdks/javascript/src/common/Exceptions.ts#L24 ApiError}
     * @see {@link https://api-docs.devopness.com/#tag/API-Reference/Errors Errors}
     */
    export declare class ApiError<T> extends SdkError {
      errors?: Record<string, Array<string>>
      response?: AxiosResponse<T>
      status: number
      constructor(error: AxiosError)
      private setMessage
    }
  }
}
