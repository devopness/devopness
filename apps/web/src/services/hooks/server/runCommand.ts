import type { SdkExceptions } from '@devopness/sdk-js'
import devopnessApi from 'src/services/devopness/api'
import { useHandleApiMutate } from 'src/services/hooks/handleApiMutate'

type apiMutateParameters = Parameters<
  ReturnType<typeof useHandleApiMutate>['apiMutate']
>

/** Payload accepted by `POST /servers/{server_id}/run-command`. */
type RunCommandPayload = {
  /** Non-interactive shell command to run (1–10000 characters). */
  command: string
  /** OS user that runs the command; only `devopness` is accepted today. */
  run_as_user?: string
  /** Optional comment recorded on the Action for audit (at most 255 characters). */
  trigger_comment?: string
}

function useRunCommandServer() {
  const { apiMutate, isMutating } = useHandleApiMutate()

  const run = (
    serverId: number,
    payload: RunCommandPayload,
    callbackSuccess?: apiMutateParameters[1],
    callbackError?: apiMutateParameters[2]
  ) =>
    apiMutate(
      () =>
        devopnessApi.servers.runCommandServer(serverId, {
          command: payload.command,
          // TODO: expose a run_as_user field once the API accepts both devopness and root.
          // TODO: replace this literal with the OsUser enum when the SDK exports it (DVN-18716).
          run_as_user: payload.run_as_user ?? 'devopness',
          trigger_comment: payload.trigger_comment,
        }),
      callbackSuccess,
      callbackError
    )

  return { run, isMutating }
}

export { useRunCommandServer }
export type { RunCommandPayload }
