import React, { useEffect, useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'

import type { SdkExceptions } from '@devopness/sdk-js'

import RemoveStep from './RemoveStep'
import ReviewStep from './ReviewStep'
import {
  Container,
  Loading as LoadingForm,
  Steppers,
} from 'src/components/Forms'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import { getColor } from 'src/helpers/theme'
import { navigateTo } from 'src/hooks/breadcrumb'
import { useNotifications } from 'src/hooks/notification'
import useSourceProvider from 'src/services/hooks/sourceProvider'
import int from 'src/utils/int'

interface SourceProviderRemoveProps {
  sourceProviderId: string
}

interface SourceProviderProps {
  sourceProviderName: string
  sourceProviderConfirmName: string
}

const forwardButton = {
  backgroundColor: getColor('failed50'),
  value: 'remove',
  borderColor: getColor('transparent'),
}

const SourceProviderRemove = ({
  sourceProviderId,
}: SourceProviderRemoveProps) => {
  const [
    allowNext,
    setAllowNext,
  ] = useState<boolean>(false)
  const [
    errors,
    setErrors,
  ] = useState<SdkExceptions.ErrorResponseData | undefined>(undefined)
  const [
    currentStep,
    setCurrentStep,
  ] = useState<number>(0)
  const { isLoading, sourceProvider, removeSourceProvider } = useSourceProvider(
    int(sourceProviderId)
  )

  const useFormMethods = useForm<SourceProviderProps>({
    defaultValues: {
      sourceProviderName: 'undefined',
      sourceProviderConfirmName: undefined,
    },
    mode: 'onBlur',
  })
  const { notifySuccess } = useNotifications()
  const watchSourceProviderName = useFormMethods.watch('sourceProviderName')
  const watcSourceProviderConfirmName = useFormMethods.watch(
    'sourceProviderConfirmName'
  )

  const updateStep = (step: number) => {
    setCurrentStep(step)
  }

  const steppers: StepperDataProps<SourceProviderProps>[] = [
    {
      label: 'Remove',
      component: <RemoveStep />,
      validateFields: [
        'sourceProviderName',
        'sourceProviderConfirmName',
      ],
    },
    {
      label: 'Review',
      component: <ReviewStep />,
      validateFields: [],
    },
  ]

  const isLastStep = currentStep === steppers.length - 1

  const backToSourceProviderList = navigateTo(`/profile/source-providers/`)

  const handleSubmit = async () => {
    await removeSourceProvider(
      Number(sourceProviderId),
      () => {
        notifySuccess(`${sourceProvider?.provider_user_nickname} removed.`)
        backToSourceProviderList()
      },
      (err: SdkExceptions.ErrorResponseData) => {
        setErrors(err)
      }
    )
  }
  useEffect(() => {
    if (sourceProvider?.provider_user_nickname) {
      useFormMethods.setValue(
        'sourceProviderName',
        sourceProvider.provider_user_nickname
      )
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    sourceProvider,
  ])

  useEffect(() => {
    setAllowNext(watcSourceProviderConfirmName === watchSourceProviderName)
  }, [
    watcSourceProviderConfirmName,
    watchSourceProviderName,
  ])

  if (isLoading) {
    return (
      <Container>
        <LoadingForm ariaLabel="loading" />
      </Container>
    )
  }

  return (
    <Container noTopMargin>
      <FormProvider {...useFormMethods}>
        <Steppers<SourceProviderProps>
          useFormMethods={useFormMethods}
          steppersData={steppers}
          onSubmit={handleSubmit}
          onCancel={backToSourceProviderList}
          disabledNext={!allowNext}
          error={errors}
          updateCurrentStep={updateStep}
          forwardButton={isLastStep ? forwardButton : undefined}
        />
      </FormProvider>
    </Container>
  )
}

export default SourceProviderRemove
