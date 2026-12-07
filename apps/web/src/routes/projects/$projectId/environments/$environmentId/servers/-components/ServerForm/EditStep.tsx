import React, { useEffect, useMemo } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import {
  Input,
  Label,
  RadioSelectCards,
  FormText,
  Select,
  type OptionProps,
} from '@devopness/ui-react'
import { useLocation, useParams } from '@tanstack/react-router'
import type { Validate } from 'react-hook-form-v7'
import { Controller, useFormContext } from 'react-hook-form-v7'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'
import { buildAddNewResourceTypeOption } from 'src/helpers/buildCreateNewResourceTypeOption'
import { useFormValuesV7 } from 'src/hooks/useFormValuesV7'
import { useCredentialEnvironmentLink } from 'src/services/hooks/credentials'
import type useServer from 'src/services/hooks/server'
import int from 'src/utils/int'
import { Redirect } from 'src/utils/router-redirect'
import { isDefined } from 'src/utils/type-guards'

const MIN_PARALLEL_ACTIONS = 0
const MAX_PARALLEL_ACTIONS = 65535
/**
 * TODO: define `max_parallel_actions` initial value considering:
 * 1) `server:check_provisioned` depends of `server:add` be started to
 * work therefore `max_parallel_actions: 1` sometimes cause
 * `check_provisioned` to fail or at least retry automatically in the
 * background, taking longer than needed.
 *
 * 2) Devopness might no longer support `nano` cloud VM instances, as
 * they're oftenly fail to complete server setup, for being too
 * limited in resources, and `nano` instances usually cannot handle
 * more than 1 action at a time.
 *
 * 3) Change the number of `max_parallel_actions` for a server could
 * become a feature of our premium plans, as more actions running
 * consume more resoures of Devopness own infra and also can lead
 * to more users requesting support, increasing our operation
 * costs and hence it's fair to charge for that.
 *
 * For now, until we have a clear definition on the above topics
 * `max_parallel_actions: 2`, to prevent `check_provisioned`
 * from slowing down the server setup process.
 */
const DEFAULT_SERVER_MAX_PARALLEL_ACTIONS = 2

const validateMaxParallelActions: Validate<number, EditStepFormData> = (
  value
) => {
  const parsedValue = Number(value || 0)
  const notInteger = !Number.isInteger(parsedValue)

  if (parsedValue < MIN_PARALLEL_ACTIONS) {
    return `Value must be greater than or equal to ${MIN_PARALLEL_ACTIONS}`
  }
  if (parsedValue > MAX_PARALLEL_ACTIONS) {
    return `Value must be less than or equal to ${MAX_PARALLEL_ACTIONS}`
  }
  if (notInteger) {
    return 'Value must be an integer'
  }
  return true
}

const ADD_NEW_CREDENTIAL = buildAddNewResourceTypeOption({
  resourceType: 'credential',
})

interface EditStepFormData {
  hostname: string
  ip_address: string
  ssh_port: number
  max_parallel_actions: number
  credential_provider: OptionProps<string> | null
  credential_id?: OptionProps<
    | ReturnType<typeof useCredentialEnvironmentLink>['data'][number]['id']
    | (typeof ADD_NEW_CREDENTIAL)['value']
  > | null
}

type EditStepProps = {
  server: ReturnType<typeof useServer>['data']
}

function EditStep({ server }: EditStepProps) {
  const { control, formState, register, setValue } =
    useFormContext<EditStepFormData>()
  const { projectId, environmentId } = useParams({ strict: false })
  const { credential_id } = useFormValuesV7<EditStepFormData>()

  const credentialProvider = isDefined(server)
    ? {
        label: server.provider_name_human_readable,
        value: server.provider_name,
        icon: server.provider_name,
      }
    : undefined

  const { data: credentials, isLoading: isLoadingCredentials } =
    useCredentialEnvironmentLink({
      environmentId: int(environmentId),
      type: 'cloud_provider',
      provider: server?.provider_name,
    })
  const credentialOptions = useMemo(
    () => [
      ...credentials.map(({ id, name }) => ({
        value: id,
        label: name,
      })),
      ADD_NEW_CREDENTIAL,
    ],
    [credentials]
  )

  const isServerSelfHosted =
    credentialProvider?.value === SdkModels.StaticCloudProviderCode.SelfHosted

  const formValues = useFormValuesV7<EditStepFormData>()
  const credentialProviderOptions = [credentialProvider]
    .filter(isDefined)
    .map((provider) => ({ ...provider, checked: true }))

  if (
    isDefined(credentialProvider) &&
    formValues.credential_provider?.value !== credentialProvider.value
  ) {
    setValue('credential_provider', credentialProvider)
  }

  useEffect(() => {
    register('credential_provider')
  }, [register])

  const { pathname } = useLocation()

  if (credential_id?.value === 'add-credential') {
    return (
      <Redirect
        to={`/projects/${projectId}/environments/${environmentId}/credentials/add`}
        search={{
          returnTo: pathname,
          provider: credentialProvider?.value,
        }}
      />
    )
  }

  return (
    <>
      <FormText
        title={`Edit ${label.server} settings`}
        subTitle={`
          Here you can update your ${label.server} connection details and resource consumption.
          For example: if the ${label.server} was stopped without a static IP address attached
          to it, the IP address may have changed in the cloud provider. To make sure the
          new IP address and SSH port are reachable, and refer to this same ${label.server},
          Devopness will attempt to connect to the ${label.server} using the new IP address and
          SSH port and validate if the ${label.server}'s current hostname is the same as previous hostname.
        `}
      />

      <Label
        key="credential_provider_label"
        value={label.cloudProvider}
        helpValue={`The ${label.cloudProvider} where the ${label.server} will be provisioned`}
      />
      <RadioSelectCards
        data={credentialProviderOptions}
        key="credential_provider"
        name="credential_provider"
        error={formState.errors?.credential_provider}
        inputProps={{
          disabled: isDefined(credentialProvider),
        }}
        isLoading={!isDefined(credentialProvider)}
      />

      <Label value="Credential" />
      <Controller
        control={control}
        render={({ field, fieldState }) => (
          <Select<NonNullable<EditStepFormData['credential_id']>['value']>
            options={credentialOptions}
            error={fieldState.error ?? formState.errors?.credential_id}
            isClearable={!isServerSelfHosted}
            isDisabled={isServerSelfHosted}
            isLoading={!isServerSelfHosted && isLoadingCredentials}
            {...field}
          />
        )}
        key="credential_id"
        name="credential_id"
        rules={{
          required: !isServerSelfHosted,
        }}
        defaultValue={
          isDefined(server?.credential)
            ? {
                label: server.credential.name,
                value: server.credential.id,
              }
            : null
        }
      />

      <Label
        value="Hostname"
        helpValue={`
          The hostname of the ${label.server} when originally connected with Devopness.
        `}
      />
      <Input
        type="text"
        error={formState.errors?.hostname}
        {...register('hostname', {
          required: true,
        })}
        defaultValue={server?.hostname}
        readOnly
      />

      <Label
        value="IP Address"
        helpValue={`The ${label.server}'s public IP address`}
      />
      <Input
        type="text"
        error={formState.errors?.ip_address}
        {...register('ip_address', {
          required: true,
        })}
        defaultValue={server?.ip_address}
      />

      <Label
        value="SSH Port"
        helpValue={`
          The network port number on which the SSH Linux service
          listens for incoming SSH connections to this ${label.server}.
          By default, SSH ${label.servers} listen on port 22.
        `}
      />
      <Input
        type="number"
        removeArrows
        error={formState.errors?.ssh_port}
        {...register('ssh_port', {
          required: true,
        })}
        readOnly={
          server?.provider_name !== SdkModels.StaticCloudProviderCode.SelfHosted
        }
        defaultValue={server?.ssh_port}
      />

      <Label
        value={`Max parallel ${label.actions}`}
        helpValue={`
          Maximum number of ${label.actions} that can run in parallel on this
          ${label.server} through Devopness ${label.pipelines}.
          '0' means no limit of simultaneous ${label.actions}.
          '1' means a single ${label.action} will be started at a time to run
          on this ${label.server}, and other ${label.actions} triggered in
          parallel will wait on a queue.
        `}
      />
      <Input
        type="number"
        min={MIN_PARALLEL_ACTIONS}
        max={MAX_PARALLEL_ACTIONS}
        defaultValue={
          server?.max_parallel_actions ?? DEFAULT_SERVER_MAX_PARALLEL_ACTIONS
        }
        placeholder="0 (Unlimited), 1 (an action at a time) ... "
        error={formState.errors?.max_parallel_actions}
        {...register('max_parallel_actions', {
          validate: validateMaxParallelActions,
        })}
      />
    </>
  )
}

export type { EditStepFormData }
export { EditStep, DEFAULT_SERVER_MAX_PARALLEL_ACTIONS }
