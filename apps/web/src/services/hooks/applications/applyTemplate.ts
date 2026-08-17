import type { SdkExceptions } from '@devopness/sdk-js'
import devopnessApi from 'src/services/devopness/api'
import { isDefined } from 'src/utils/type-guards'

import { useHandleApiMutate } from '../handleApiMutate'

type ApplyApplicationTemplateArgs = {
  environmentId?: number
  templateId: string
  templateInputs: Record<string, string | number>
}

function useApplyApplicationTemplate() {
  const { apiMutate, isMutating } = useHandleApiMutate()

  const apply = async (
    { environmentId, templateId, templateInputs }: ApplyApplicationTemplateArgs,
    callbackSuccess?: (
      response: Awaited<
        ReturnType<
          typeof devopnessApi.applications.applyTemplateEnvironmentApplication
        >
      >
    ) => void,
    callbackError?: (error: SdkExceptions.ApiError<unknown>) => void
  ) => {
    if (!isDefined(environmentId)) return

    apiMutate(
      () =>
        devopnessApi.applications.applyTemplateEnvironmentApplication(
          environmentId,
          {
            template_id: templateId,
            // Do not send dry_run. A true flag would return 204 and create
            // nothing; this flow applies once.
            template_inputs: templateInputs as unknown as Parameters<
              typeof devopnessApi.applications.applyTemplateEnvironmentApplication
            >[1]['template_inputs'],
          }
        ),
      callbackSuccess,
      callbackError
    )
  }

  return {
    apply,
    isApplying: isMutating,
  }
}

export { useApplyApplicationTemplate }
export type { ApplyApplicationTemplateArgs }
