import React, { useEffect, useState } from 'react'
import type { SubmitHandler } from 'react-hook-form'
import { useForm, FormProvider } from 'react-hook-form'

import type { SdkExceptions } from '@devopness/sdk-js'
import { SdkModels } from '@devopness/sdk-js'
import { useStaticNetworkRules } from '@hooks/static'
import { useNavigate, useParams } from '@reach/router'

import type { BuildingStepFormData } from './BuildingStep'
import { BuildingStep } from './BuildingStep'
import { Container } from 'src/components/Forms'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import Steppers from 'src/components/Forms/Steppers'
import { useNotifications } from 'src/hooks/notification'
import { useEnvironments } from 'src/redux/environments'
import useNetworkRule from 'src/services/hooks/networkRule'
import { joinPaths } from 'src/utils/joinPaths'
import type { WithOptional } from 'src/utils/type-guards'

type MutateNetworkRuleFormData = BuildingStepFormData

interface CreateNetworkRuleProps {
  environmentId: string
}

function CreateNetworkRulesForm() {
  const { environmentId } = useParams<CreateNetworkRuleProps>()
  const navigate = useNavigate()
  const { triggerNotification } = useNotifications()

  const [
    formError,
    setFormError,
  ] = useState<SdkExceptions.ErrorResponseData | null>(null)
  const { openedEnvironment } = useEnvironments()

  const { add: addNetworkRule, isSubmitting } = useNetworkRule()
  const { dataOptions } = useStaticNetworkRules()

  const returnToNetworkRules = () =>
    navigate(
      joinPaths([
        location.pathname as '/projects/:projectId/environments/:environmentId/network-rules/add',
        '../',
      ])
    )

  const useFormMethods = useForm<MutateNetworkRuleFormData>({
    defaultValues: {
      name: undefined,
      direction: undefined,
      protocol: undefined,
      cidr_block: undefined,
      port: undefined,
      environment: undefined,
    },
    mode: 'onBlur',
  })

  const onSubmit: SubmitHandler<
    WithOptional<MutateNetworkRuleFormData, 'direction'>
  > = (data) => {
    const networkModelData: SdkModels.NetworkRuleEnvironmentCreate = {
      name: data.name,
      direction:
        data?.direction?.value || SdkModels.NetworkRuleDirection.Inbound,
      protocol: data.protocol.value.protocol,
      cidr_block: data.cidr_block,
      port: data.port,
    }

    addNetworkRule(
      Number(environmentId),
      networkModelData,
      ({ data }) => {
        triggerNotification({
          resourceType: 'network-rule',
          operation: 'add',
        })
        navigate(
          joinPaths([
            location.pathname as '/projects/:id/environments/:id/network-rules/add',
            '../',
            String(data.id) as ':resourceId',
          ])
        )
      },
      (error) => setFormError(error)
    )
  }

  const onCancel = () => returnToNetworkRules()

  const steppers: StepperDataProps<MutateNetworkRuleFormData>[] = [
    {
      label: 'Building',
      component: (
        <BuildingStep
          directionOptions={dataOptions.directions}
          protocolOptions={dataOptions.protocols}
        />
      ),
      validateFields: [
        'name',
        'direction',
        'protocol',
        'cidr_block',
        'port',
      ],
    },
  ]

  useEffect(() => {
    useFormMethods.setValue(
      'direction',
      dataOptions.directions.find(
        ({ value }) => value === SdkModels.NetworkRuleDirection.Inbound
      )
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    dataOptions.directions,
  ])

  const externalStepValidation = (stepNumber: number) => {
    const formValues: MutateNetworkRuleFormData = useFormMethods.getValues()

    switch (stepNumber) {
      case 1:
        if (formValues.environment.servers.length === 0) {
          useFormMethods.setError('environment', {
            type: 'manual',
            message: 'A environment must have at least one server checked.',
          })
          useFormMethods.setError('servers', {
            type: 'manual',
            message: 'You need to select a server!',
          })
          return false
        }
        return true
      default:
        return true
    }
  }

  return (
    <Container noTopMargin>
      <FormProvider {...useFormMethods}>
        <Steppers<MutateNetworkRuleFormData>
          useFormMethods={useFormMethods}
          steppersData={steppers}
          onSubmit={onSubmit}
          onCancel={onCancel}
          disabledConfirm={openedEnvironment.data?.servers?.length === 0}
          submitting={isSubmitting}
          externalStepValidation={externalStepValidation}
          error={formError}
        />
      </FormProvider>
    </Container>
  )
}

export { BuildingStep, CreateNetworkRulesForm }
export type { MutateNetworkRuleFormData }
