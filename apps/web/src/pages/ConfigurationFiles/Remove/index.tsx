import React, { useState, useEffect } from 'react'
import { FormProvider, useForm } from 'react-hook-form'

import RemoveStep from './RemoveStep'
import ReviewStep from './ReviewStep'
import { Alert, Container } from 'src/components/Forms'
import LoadingForm from 'src/components/Forms/Loading'
import Steppers, { StepperDataProps } from 'src/components/Forms/Steppers'
import { getColor } from 'src/helpers/theme'
import { useNotifications } from 'src/hooks/notification'
import useLocation from 'src/hooks/useLocation'
import useConfigFile from 'src/services/hooks/configFile'
import useEnvironment from 'src/services/hooks/environment'

interface RemoveConfigFileFormProps {
  environmentId: string
  configFileId: string
  resource: string
}

interface ConfigFileProps {
  configFileName: string
  configFileConfirmName: string
}

const forwardButton = {
  backgroundColor: getColor('failed50'),
  value: 'remove',
  borderColor: getColor('transparent'),
}

const RemoveTeamForm = ({
  environmentId,
  configFileId,
  resource,
}: RemoveConfigFileFormProps) => {
  const { navigate } = useLocation()
  const [allowNext, setAllowNext] = useState<boolean>(false)
  const [currentStep, setCurrentStep] = useState<number>(0)
  const [error, setError] = useState<string | null>(null)
  const {
    isLoading: isLoadingConfigFile,
    data: configFile,
    remove,
    isRemoving,
  } = useConfigFile(Number(configFileId))
  const { notifySuccess } = useNotifications()
  const { data: environment, isLoading: isLoadingEnvironment } =
    useEnvironment(environmentId)

  const useFormMethods = useForm<ConfigFileProps>({
    defaultValues: {
      configFileName: undefined,
      configFileConfirmName: undefined,
    },
    mode: 'onBlur',
  })

  const updateStep = (step: number) => {
    setCurrentStep(step)
  }

  const watchName = useFormMethods.watch('configFileName')
  const watchConfirmName = useFormMethods.watch('configFileConfirmName')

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
      validateFields: ['configFileName', 'configFileConfirmName'],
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
      useFormMethods.setValue('configFileName', configFile.data.key)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [configFile])

  useEffect(() => {
    setAllowNext(watchConfirmName === watchName)
  }, [watchConfirmName, watchName])

  useEffect(() => {
    if (!isLoadingEnvironment) {
      if (
        !environment?.current_user_permissions?.includes(
          `${resource.slice(0, resource.length - 1)}:update`
        )
      ) {
        backToConfigFileDetails()
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [environment, isLoadingEnvironment])

  useEffect(() => {
    if (resource !== 'services' && resource !== 'applications') {
      setError(`Resource does not support configuration files.`)
    } else if (!configFile?.data) {
      setError('404 Not found.')
    } else {
      setError(null)
    }
  }, [resource, configFile?.data, configFile])

  return (
    <>
      {isLoadingConfigFile ? (
        <Container>
          <LoadingForm ariaLabel="loading" />
        </Container>
      ) : (
        <Container noTopMargin>
          {error ? (
            <Alert alertDescription={error} type="error" />
          ) : (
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
          )}
        </Container>
      )}
    </>
  )
}

export default RemoveTeamForm
