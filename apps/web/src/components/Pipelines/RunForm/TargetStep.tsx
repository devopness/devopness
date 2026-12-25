import { useEffect, useMemo } from 'react'
import type { SdkModels } from '@devopness/sdk-js'
import { Controller } from 'react-hook-form'
import { Label, FormText, Select, type OptionProps } from '@devopness/ui-react'
import { useLocation } from '@tanstack/react-router'
import { useFormContext } from 'react-hook-form'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'
import { buildAddNewResourceTypeOption } from 'src/helpers/buildCreateNewResourceTypeOption'
import { useFormValues } from 'src/hooks/useFormValues'
import type useResourceLinksByLinkType from 'src/services/hooks/resourceLinksByLinkType'
import type { useServers } from 'src/services/hooks/servers'
import { joinPaths } from 'src/utils/joinPaths'
import { Redirect } from 'src/utils/routerRedirect'
import { isDefined } from 'src/utils/typeGuards'

type TargetStepProps = {
  defaultTargets: ReturnType<typeof useResourceLinksByLinkType>['data']
  environmentUrl: '/projects/:projectId/environments/:environmentId'
  formTitlePrefix: string
  servers: ReturnType<typeof useServers>['data']
}

type TargetStepFormData = {
  targets?: OptionProps<
    | ReturnType<typeof useServers>['data'][number]
    | (typeof ADD_NEW_TARGET)['value']
  >[]
}

const ADD_NEW_TARGET = buildAddNewResourceTypeOption({
  resourceType: 'server',
})

/**
 * Step component for selecting target servers in a pipeline run
 *
 * This component allows users to select which servers should be targeted
 * by the pipeline operation. It supports both selecting existing servers
 * and adding new ones.
 */
function TargetStep({
  defaultTargets,
  environmentUrl,
  formTitlePrefix,
  servers,
}: TargetStepProps) {
  const { clearErrors, control, setValue } =
    useFormContext<TargetStepFormData>()
  const { pathname } = useLocation()

  const targets = useMemo(
    () => [
      ...(servers.map(
        (server) =>
          ({
            label: server.name,
            value: server,
            icon: server.provider_name,
          }) as const satisfies NonNullable<
            TargetStepFormData['targets']
          >[number]
      ) ?? []),
      ADD_NEW_TARGET,
    ],
    [servers]
  )

  const defaultTargetsOptions = useMemo(
    () =>
      targets?.filter(({ value }) =>
        defaultTargets?.some(
          ({ resource_id }) =>
            value !== ADD_NEW_TARGET.value && value.id === resource_id
        )
      ),
    [defaultTargets, targets]
  )

  const currentValues = useFormValues<TargetStepFormData>()
  const returnTo = `${pathname}${window.location.search}`

  // Set default targets when they become available (after async load completes)
  useEffect(() => {
    if (!isDefined(currentValues.targets) && defaultTargetsOptions.length > 0) {
      setValue('targets', defaultTargetsOptions)
    }
  }, [currentValues.targets, defaultTargetsOptions, setValue])

  if (
    currentValues.targets?.some(({ value }) => value === ADD_NEW_TARGET.value)
  ) {
    return (
      <Redirect
        to={joinPaths([environmentUrl, 'servers', 'add'])}
        search={{ returnTo }}
      />
    )
  }

  return (
    <>
      <FormText title={`${formTitlePrefix}: Select ${label.servers}`} />

      <Label
        value={label.servers}
        helpValue={`
          This operation will only affect the selected ${label.servers}.
          ${label.servers} already linked to this resource are pre-selected by default.
        `}
      />
      <Controller
        control={control}
        name="targets"
        defaultValue={defaultTargetsOptions ?? []}
        rules={{
          required: true,
          validate: (value) => {
            if (!value || value.length === 0) {
              return 'At least one server is required'
            }
          },
        }}
        render={({ field: { name, onBlur, onChange, value }, fieldState }) => (
          <Select<SdkModels.ServerRelation | (typeof ADD_NEW_TARGET)['value']>
            error={fieldState.error}
            isMulti
            name={name}
            onBlur={onBlur}
            options={targets}
            onChange={(selected) => {
              // Environments with one available server select it automatically. Select emits
              // that choice as one option, so normalize it to the multi-server form shape used
              // by validation, review, and action submission.
              onChange(
                isDefined(selected)
                  ? Array.isArray(selected)
                    ? selected
                    : [selected]
                  : []
              )
              clearErrors('targets')
            }}
            placeholder={`Select ${label.servers} to run the operation`}
            value={value}
          />
        )}
      />
    </>
  )
}

export type { TargetStepFormData }
export { TargetStep }
