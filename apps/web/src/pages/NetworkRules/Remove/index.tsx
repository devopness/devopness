import React, { useEffect, useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'

import RemoveStep from './RemoveStep'
import ReviewStep from './ReviewStep'
import {
  Container,
  Loading as LoadingForm,
  Steppers,
} from 'src/components/Forms'
import { StepperDataProps } from 'src/components/Forms/Steppers'
import { getColor } from 'src/helpers/theme'
import { navigateTo } from 'src/hooks/breadcrumb'
import { useNotifications } from 'src/hooks/notification'
import useLocation from 'src/hooks/useLocation'
import { useEnvironment } from 'src/services/hooks/environment/environment'
import { useNetworkRule } from 'src/services/hooks/networkRule/networkRule'

interface NetworkRuleRemoveProps {
  networkRuleId: string
  environmentId: string
  projectId: string
}

interface NetworkRuleProps {
  networkRuleName: string
  networkRuleConfirmName: string
}

const forwardButton = {
  backgroundColor: getColor('failed50'),
  value: 'remove',
  borderColor: getColor('transparent'),
}

const NetworkRuleRemove = ({
  networkRuleId,
  environmentId,
  projectId,
}: NetworkRuleRemoveProps) => {
  const [allowNext, setAllowNext] = useState<boolean>(false)
  const [currentStep, setCurrentStep] = useState<number>(0)
  const {
    isLoading: isLoadingNetworkRule,
    networkRule,
    isRemoving,
    remove,
  } = useNetworkRule(Number(networkRuleId))
  const { environment, isLoading: isLoadingEnvironment } = useEnvironment(
    Number(environmentId)
  )
  const useFormMethods = useForm<NetworkRuleProps>({
    defaultValues: {
      networkRuleName: undefined,
      networkRuleConfirmName: undefined,
    },
    mode: 'onBlur',
  })
  const { notifySuccess } = useNotifications()
  const { navigate } = useLocation()

  const watchNetworkRuleName = useFormMethods.watch('networkRuleName')
  const watchNetworkRuleConfirmName = useFormMethods.watch(
    'networkRuleConfirmName'
  )

  const updateStep = (step: number) => {
    setCurrentStep(step)
  }

  const steppers: StepperDataProps<NetworkRuleProps>[] = [
    {
      label: 'Remove',
      component: <RemoveStep />,
      validateFields: ['networkRuleName', 'networkRuleConfirmName'],
    },
    {
      label: 'Review',
      component: <ReviewStep />,
      validateFields: [],
    },
  ]

  const isLastStep = currentStep === steppers.length - 1

  const backToNetworkRulesList = navigateTo(
    `/projects/${projectId}/environments/${environmentId}/network-rules/`
  )
  const backToNetworkRule = navigateTo(
    `/projects/${projectId}/environments/${environmentId}/network-rules/${networkRuleId}/`
  )
  const goToActions = (actionId: string | undefined) =>
    navigate(`/actions/${actionId}`)

  const handleSubmit = async () => {
    await remove(
      Number(networkRuleId),
      (response) => {
        notifySuccess(`Removal triggered, please wait.`)
        goToActions(response.actionId?.toString())
      },
      () => true
    )
  }

  useEffect(() => {
    if (networkRule?.name) {
      useFormMethods.setValue('networkRuleName', networkRule.name)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [networkRule])

  useEffect(() => {
    setAllowNext(watchNetworkRuleConfirmName === watchNetworkRuleName)
  }, [watchNetworkRuleConfirmName, watchNetworkRuleName])

  useEffect(() => {
    if (
      !isLoadingEnvironment &&
      !environment?.current_user_permissions?.includes('network-rule:delete')
    ) {
      backToNetworkRule()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [environment?.current_user_permissions, isLoadingEnvironment])

  if (isLoadingNetworkRule || isLoadingEnvironment) {
    return (
      <Container>
        <LoadingForm ariaLabel="loading" />
      </Container>
    )
  }

  return (
    <Container noTopMargin>
      <FormProvider {...useFormMethods}>
        <Steppers<NetworkRuleProps>
          useFormMethods={useFormMethods}
          steppersData={steppers}
          onSubmit={handleSubmit}
          submitting={isRemoving}
          onCancel={backToNetworkRulesList}
          disabledNext={!allowNext}
          updateCurrentStep={updateStep}
          forwardButton={isLastStep ? forwardButton : undefined}
        />
      </FormProvider>
    </Container>
  )
}

export default NetworkRuleRemove
