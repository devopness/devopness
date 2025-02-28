import React, { useMemo } from 'react'
import type { UnpackNestedValue } from 'react-hook-form'
import { useFormContext } from 'react-hook-form'

import type { OptionProps } from 'src/components/Forms'
import { Label, Select, Text } from 'src/components/Forms'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'
import { buildAddNewResourceTypeOption } from 'src/helpers/buildCreateNewResourceTypeOption'
import { useFormValues } from 'src/hooks/useFormValues'
import type useEnvironment from 'src/services/hooks/environment'
import type useResourceLinksByLinkType from 'src/services/hooks/resourceLinksByLinkType'
import { joinPaths } from 'src/utils/joinPaths'
import { Redirect } from 'src/utils/router-redirect'
import { isDefined } from 'src/utils/type-guards'

type TargetStepProps = {
  defaultTargets: ReturnType<typeof useResourceLinksByLinkType>['data']
  environment: ReturnType<typeof useEnvironment>['data']
  environmentUrl: '/projects/:projectId/environments/:environmentId'
  formTitlePrefix: string
}

type TargetStepFormData = {
  targets?: UnpackNestedValue<
    OptionProps<
      | NonNullable<TargetStepProps['environment']>['servers'][number]
      | (typeof ADD_NEW_TARGET)['value']
    >[]
  >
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
  environment,
  environmentUrl,
  formTitlePrefix,
}: TargetStepProps) {
  const { clearErrors, formState, register, setValue } =
    useFormContext<TargetStepFormData>()

  const targets = useMemo(
    () => [
      ...(environment?.servers.map(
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
    [
      environment,
    ]
  )

  const defaultTargetsOptions = useMemo(
    () =>
      targets?.filter(({ value }) =>
        defaultTargets?.some(
          ({ resource_id }) =>
            value !== ADD_NEW_TARGET.value && value.id === resource_id
        )
      ),
    [
      defaultTargets,
      targets,
    ]
  )

  const currentValues = useFormValues<TargetStepFormData>()

  if (!isDefined(currentValues.targets)) {
    setValue('targets', defaultTargetsOptions)
  }

  if (
    currentValues.targets?.some(({ value }) => value === ADD_NEW_TARGET.value)
  ) {
    return (
      <Redirect
        to={joinPaths([
          environmentUrl,
          'servers',
          'add',
        ])}
      />
    )
  }

  return (
    <>
      <Text title={`${formTitlePrefix}: Select ${label.servers}`} />

      <Label
        value={label.servers}
        helpValue={`
          This operation will only affect the selected ${label.servers}.
          ${label.servers} already linked to this resource are pre-selected by default.
        `}
      />
      <Select<
        NonNullable<
          UnpackNestedValue<TargetStepFormData['targets']>
        >[number]['value']
      >
        defaultValue={defaultTargetsOptions}
        error={formState.errors?.targets}
        inputref={
          register('targets', {
            required: true,
            validate: (value) => {
              if (value.length === 0) {
                return 'At least one server is required'
              }
            },
          }) as unknown as React.MutableRefObject<any>
        }
        isMulti
        name="targets"
        options={targets}
        onChange={(value) => {
          setValue('targets', value)
          clearErrors('targets')
        }}
        placeholder={`Select ${label.servers} to run the operation`}
      />
    </>
  )
}

export type { TargetStepFormData }
export { TargetStep }
