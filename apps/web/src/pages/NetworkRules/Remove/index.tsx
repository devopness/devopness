import React, { useEffect, useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'

import { navigate } from '@reach/router'

import RemoveStep from './RemoveStep'
import ReviewStep from './ReviewStep'
import {
  Container,
  Loading as LoadingForm,
  Steppers,
} from 'src/components/Forms'
import { StepperDataProps } from 'src/components/Forms/Steppers'
import { useNotifications } from 'src/hooks/notification'
import { useNetworkRules } from 'src/services/hooks/networkRules/networkRules'

interface NetworkRuleRemoveProps {
  networkRuleId: string
}

interface NetworkRuleProps {
  networkRuleName: string
  networkRuleConfirmName: string
}

const NetworkRuleRemove = ({ networkRuleId }: NetworkRuleRemoveProps) => {
  const [allowNext, setAllowNext] = useState<boolean>(false)
  const {
    isLoading: isLoadingNetworkRule,
    networkRules,
    isRemoving,
    remove,
  } = useNetworkRules(Number(networkRuleId))
  const useFormMethods = useForm<NetworkRuleProps>({
    defaultValues: {
      networkRuleName: undefined,
      networkRuleConfirmName: undefined,
    },
    mode: 'onBlur',
  })
  const { notifySuccess } = useNotifications()
  const watchNetworkRuleName = useFormMethods.watch('networkRuleName')
  const watchNetworkRuleConfirmName = useFormMethods.watch(
    'networkRuleConfirmName'
  )
  const steppers: StepperDataProps<NetworkRuleProps>[] = [
    {
      label: 'Remove',
      component: <RemoveStep />,
      validateFields: ['networkRuleName', 'networkRuleConfirmName'],
    },
    {
      label: 'Remove',
      component: <ReviewStep />,
      validateFields: [],
    },
  ]
  const backToNetworkRulesList = () => navigate(`../../`)
  const handleSubmit = async () => {
    await remove(
      Number(networkRuleId),
      () => {
        notifySuccess(`${networkRules?.name} removed`)
        backToNetworkRulesList()
      },
      () => true
    )
  }

  useEffect(() => {
    if (networkRules?.name) {
      useFormMethods.setValue('networkRuleName', networkRules.name)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [networkRules])

  useEffect(() => {
    setAllowNext(watchNetworkRuleConfirmName === watchNetworkRuleName)
  }, [watchNetworkRuleConfirmName, watchNetworkRuleName])

  if (isLoadingNetworkRule) {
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
        />
      </FormProvider>
    </Container>
  )
}

export default NetworkRuleRemove
