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
import useConfigFile from 'src/services/hooks/configFile'
import useProfile from 'src/services/hooks/profile'
import useProject from 'src/services/hooks/project'

interface RemoveConfigFileFormProps {
  projectId: string
  configFileId: string
}

interface ConfigFileProps {
  name: string
  confirmName: string
}

const forwardButton = {
  backgroundColor: getColor('failed50'),
  value: 'remove',
  borderColor: getColor('transparent'),
}

const RemoveTeamForm = ({
  projectId,
  configFileId,
}: RemoveConfigFileFormProps) => {
  const { navigate } = useLocation()
  const [allowNext, setAllowNext] = useState<boolean>(false)
  const [currentStep, setCurrentStep] = useState<number>(0)
  const {
    isLoading: isLoadingConfigFile,
    data: configFile,
    remove,
    isRemoving,
  } = useConfigFile(Number(configFileId))
  const { notifySuccess } = useNotifications()
  const { project, loading: isLoadingProject } = useProject(projectId)
  const { profile, isLoading: isLoadingProfile } = useProfile()

  const useFormMethods = useForm<ConfigFileProps>({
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

  const backToConfigFileDetails = () => navigate(`../`)
  const backToConfigFileList = () => navigate(`../../`)

  const submitForm = async ({ name }: Record<string, any>) => {
    await remove(
      Number(configFileId),
      () => {
        notifySuccess(`${name} removed.`)
        backToConfigFileList()
      },
      () => {
        backToConfigFileDetails()
      }
    )
  }

  const steppers: StepperDataProps<ConfigFileProps>[] = [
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
    if (configFile?.data?.key) {
      useFormMethods.setValue('name', configFile.data.key)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [configFile])

  useEffect(() => {
    setAllowNext(watchConfirmName === watchName)
  }, [watchConfirmName, watchName])

  useEffect(() => {
    if (!isLoadingProfile && !isLoadingProject) {
      if (project?.data?.created_by_user?.id !== profile?.id) {
        backToConfigFileDetails()
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [profile, project, isLoadingProject, isLoadingProfile])

  return (
    <>
      {isLoadingConfigFile ? (
        <Container>
          <LoadingForm />
        </Container>
      ) : (
        <Container noTopMargin>
          <FormProvider {...useFormMethods}>
            <Steppers<ConfigFileProps>
              useFormMethods={useFormMethods}
              steppersData={steppers}
              onSubmit={submitForm}
              submitting={isRemoving}
              onCancel={backToConfigFileDetails}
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

export default RemoveTeamForm
