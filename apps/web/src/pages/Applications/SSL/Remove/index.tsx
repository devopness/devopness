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
import { useSslCertificate } from 'src/services/hooks/sslCertificate/sslCertificate'

interface SslCertificateRemoveProps {
  sslCertificateId: string
}

interface SslCertificateProps {
  sslCertificateName: string
  sslCertificateConfirmName: string
}

const forwardButton = {
  backgroundColor: getColor('failed50'),
  value: 'remove',
  borderColor: getColor('transparent'),
}

const SslCertificateRemove = ({
  sslCertificateId,
}: SslCertificateRemoveProps) => {
  const [allowNext, setAllowNext] = useState<boolean>(false)
  const [currentStep, setCurrentStep] = useState<number>(0)
  const {
    isLoading: isLoadingSslCertificate,
    sslCertificate,
    isRemoving,
    remove,
  } = useSslCertificate(Number(sslCertificateId))
  const useFormMethods = useForm<SslCertificateProps>({
    defaultValues: {
      sslCertificateName: undefined,
      sslCertificateConfirmName: undefined,
    },
    mode: 'onBlur',
  })

  const updateStep = (step: number) => {
    setCurrentStep(step)
  }

  const { notifySuccess } = useNotifications()
  const watchSslCertificateName = useFormMethods.watch('sslCertificateName')
  const watchSslCertificateConfirmName = useFormMethods.watch(
    'sslCertificateConfirmName'
  )
  const steppers: StepperDataProps<SslCertificateProps>[] = [
    {
      label: 'Remove',
      component: <RemoveStep />,
      validateFields: ['sslCertificateName', 'sslCertificateConfirmName'],
    },
    {
      label: 'Review',
      component: <ReviewStep />,
      validateFields: [],
    },
  ]

  const isLastStep = currentStep === steppers.length - 1

  const backToSslCertificateList = navigateTo(`../../`)
  const handleSubmit = async () => {
    await remove(
      Number(sslCertificateId),
      () => {
        notifySuccess(`${sslCertificate?.name} removed.`)
        backToSslCertificateList()
      },
      () => true
    )
  }

  useEffect(() => {
    if (sslCertificate?.name) {
      useFormMethods.setValue('sslCertificateName', sslCertificate.name)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sslCertificate])

  useEffect(() => {
    setAllowNext(watchSslCertificateConfirmName === watchSslCertificateName)
  }, [watchSslCertificateConfirmName, watchSslCertificateName])

  if (isLoadingSslCertificate) {
    return (
      <Container>
        <LoadingForm ariaLabel="loading" />
      </Container>
    )
  }

  return (
    <Container noTopMargin>
      <FormProvider {...useFormMethods}>
        <Steppers<SslCertificateProps>
          useFormMethods={useFormMethods}
          steppersData={steppers}
          onSubmit={handleSubmit}
          submitting={isRemoving}
          onCancel={backToSslCertificateList}
          disabledNext={!allowNext}
          updateCurrentStep={updateStep}
          forwardButton={isLastStep ? forwardButton : undefined}
        />
      </FormProvider>
    </Container>
  )
}

export default SslCertificateRemove
