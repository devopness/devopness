import { isDefined } from 'src/utils/type-guards'

export function getSuccessMessage(configFileId: number | string | undefined): {
  [resourceType: string]: string
  /**
   * The default message to use if the resourceType doesn't have a specific message defined.
   */
  _fallback: string
} {
  const mutateSuccessMessage = isDefined(configFileId) ? 'updated' : 'added'

  const successMessage = {
    application: `Configuration file ${mutateSuccessMessage}. A new deployment is required for your changes to take effect.`,
    service: `Configuration file ${mutateSuccessMessage}. You need to restart or reload the service for your changes to take effect.`,
    _fallback: `Configuration file ${mutateSuccessMessage}`,
  } as const

  return successMessage
}
