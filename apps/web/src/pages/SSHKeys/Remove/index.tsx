import React, { useState, useEffect } from 'react'
import { FormProvider, useForm } from 'react-hook-form'

import RemoveStep from './RemoveStep'
import ReviewStep from './ReviewStep'
import { Container } from 'src/components/Forms'
import LoadingForm from 'src/components/Forms/Loading'
import Steppers, { StepperDataProps } from 'src/components/Forms/Steppers'
import { getColor } from 'src/helpers/theme'
import { useNotifications } from 'src/hooks/notification'
import useLocation from 'src/hooks/useLocation'
import useSshKey from 'src/services/hooks/sshKey'
import int from 'src/utils/int'

interface RemoveSSHKeysFormProps {
  projectId: string
  sshKeyId: string
}

interface SSHKeyProps {
  name: string
  confirmName: string
}

const forwardButton = {
  backgroundColor: getColor('failed50'),
  value: 'remove',
  borderColor: getColor('transparent'),
}

const RemoveSSHKeysForm = ({ sshKeyId }: RemoveSSHKeysFormProps) => {
  const { navigate } = useLocation()
  const [allowNext, setAllowNext] = useState<boolean>(false)
  const [currentStep, setCurrentStep] = useState<number>(0)
  const {
    isLoading: isLoadingSSHKey,
    sshKey,
    remove,
    isRemoving,
  } = useSshKey(Number(sshKeyId))
  const { notifySuccess } = useNotifications()
  const useFormMethods = useForm<SSHKeyProps>({
    defaultValues: {
      name: undefined,
      confirmName: undefined,
    },
    mode: 'onBlur',
  })

  const updateStep = (step: number) => {
    setCurrentStep(step)
  }

  const watchName = useFormMethods.watch('name')
  const watchConfirmName = useFormMethods.watch('confirmName')

  const backToSSHKeyDetail = () => navigate(`../`)
  const goToActions = (actionId: string | undefined) =>
    navigate(`/actions/${actionId}`)

  const submitForm = async () => {
    await remove(Number(sshKeyId), (response) => {
      notifySuccess(`Removal triggered, please wait.`)
      goToActions(response.actionId?.toString())
    })
  }

  const steppers: StepperDataProps<SSHKeyProps>[] = [
    {
      label: 'Remove',
      component: <RemoveStep />,
      validateFields: ['name', 'confirmName'],
    },
    {
      label: 'Review',
      component: <ReviewStep />,
      validateFields: [],
    },
  ]

  const isLastStep = currentStep === steppers.length - 1

  useEffect(() => {
    if (sshKey?.name) {
      useFormMethods.setValue('name', sshKey.name)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sshKey])

  useEffect(() => {
    setAllowNext(watchConfirmName === watchName)
  }, [watchConfirmName, watchName])

  return (
    <>
      {isLoadingSSHKey ? (
        <Container>
          <LoadingForm />
        </Container>
      ) : (
        <Container noTopMargin>
          <FormProvider {...useFormMethods}>
            <Steppers<SSHKeyProps>
              useFormMethods={useFormMethods}
              steppersData={steppers}
              onSubmit={submitForm}
              submitting={isRemoving}
              onCancel={backToSSHKeyDetail}
              disabledNext={!allowNext}
              updateCurrentStep={updateStep}
              forwardButton={isLastStep ? forwardButton : undefined}
            />
          </FormProvider>
        </Container>
      )}
    </>
  )
}

export default RemoveSSHKeysForm
