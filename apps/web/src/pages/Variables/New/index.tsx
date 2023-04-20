import React, { useState, useEffect, useRef } from 'react'
import { FormProvider, useForm } from 'react-hook-form'

import { SdkExceptions, SdkModels } from '@devopness/sdk-js'

import TargetStep from './TargetStep'
import VariableStep from './VariableStep'
import { Alert, Container, OptionProps } from 'src/components/Forms'
import Steppers, { StepperDataProps } from 'src/components/Forms/Steppers'
import { useNotifications } from 'src/hooks/notification'
import useLocation from 'src/hooks/useLocation'
import useApplication from 'src/services/hooks/application'
import useConfigFile from 'src/services/hooks/configFile'
import useEnvironment from 'src/services/hooks/environment'
import useService from 'src/services/hooks/service'
import useStaticApplications from 'src/services/hooks/staticApplications'
import useStaticServices from 'src/services/hooks/staticServices'
import int from 'src/utils/int'

interface RemoveVariableFormProps {
  environmentId: string
  applicationId: string
  serviceId: string
}

interface VariableProps {
  target: string
  configuration_file: string
  key: string
  value: string
}

const CreateVariableForm = ({
  environmentId,
  applicationId,
  serviceId,
}: RemoveVariableFormProps) => {
  const { navigate, location } = useLocation()
  const [error, setError] = useState<string | null>(null)
  const [parsedResource, setParsedResource] = useState<string>('')
  const [formError, setFormError] = useState<
    SdkExceptions.ErrorResponseData | null | undefined
  >(null)
  const [targetOptions, setTargetOptions] = useState<OptionProps[]>([])
  const [configFileOptions, setConfigFileOptions] = useState<OptionProps[]>([])
  const { isCreating, addConfigFileToApplication, addConfigFileToService } =
    useConfigFile()
  const { data: environment, isLoading: isLoadingEnvironment } = useEnvironment(
    int(environmentId)
  )
  const { staticApplications, isLoading: isLoadingStaticApplications } =
    useStaticApplications(parsedResource === 'application')
  const { staticServices, isLoading: isLoadingStaticServices } =
    useStaticServices(parsedResource === 'service')
  const { data: application } = useApplication(
    applicationId ? Number(applicationId) : 0
  )
  const { data: service } = useService(serviceId ? Number(serviceId) : 0)
  const { notifySuccess } = useNotifications()

  const isFirstRender = useRef(true)

  const useFormMethods = useForm<VariableProps>({
    defaultValues: {
      target: undefined,
      configuration_file: undefined,
      key: undefined,
      value: undefined,
    },
    mode: 'onBlur',
  })

  const watchTarget = useFormMethods.watch('target')

  const backToVariableList = () => navigate(`../`)

  const handleTargetValue = (target: string, configFile: string) =>
    target === SdkModels.VariableTarget.OsEnvVar
      ? (target as SdkModels.VariableTarget)
      : (configFile as SdkModels.VariableTarget)

  const submitForm = async (newData: Record<string, any>) => {
    if (parsedResource === 'application') {
      addConfigFileToApplication(
        Number(applicationId),
        {
          target: handleTargetValue(
            newData.target?.value,
            newData.configuration_file?.value
          ),
          type: SdkModels.VariableType.Variable,
          key: newData?.key,
          value: newData?.value,
          hidden: false,
        },
        () => {
          notifySuccess(
            'Variable added. A new deployment is required for your changes to take effect.'
          )
          backToVariableList()
        },
        (error) => {
          setFormError(error)
        }
      )
    } else if (parsedResource === 'service') {
      addConfigFileToService(
        Number(serviceId),
        {
          target: handleTargetValue(
            newData?.target?.value,
            newData?.configuration_file?.value
          ),
          type: SdkModels.VariableType.Variable,
          key: newData?.key,
          value: newData?.value,
          hidden: false,
        },
        () => {
          notifySuccess(
            'Variable added. You need to restart or reload the service for your changes to take effect.'
          )
          backToVariableList()
        },
        (error) => {
          setFormError(error)
        }
      )
    }
  }

  const steppers: StepperDataProps<VariableProps>[] = [
    {
      label: 'Target',
      component: (
        <TargetStep
          resource={parsedResource}
          targetOptions={targetOptions}
          loadingOptions={
            isLoadingStaticApplications && isLoadingStaticServices
          }
        />
      ),
      validateFields: ['target'],
    },
    {
      label: 'Variable',
      component: (
        <VariableStep
          resource={parsedResource}
          configFileOptions={configFileOptions}
        />
      ),
      validateFields:
        watchTarget === SdkModels.VariableTarget.ResourceConfigFile
          ? ['configuration_file', 'key', 'value']
          : ['key', 'value'],
    },
  ]

  useEffect(() => {
    if (!isLoadingEnvironment && parsedResource) {
      if (
        !environment?.current_user_permissions?.includes(
          `${parsedResource}:update`
        )
      ) {
        backToVariableList()
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [environment, isLoadingEnvironment, parsedResource])

  useEffect(() => {
    if (location.pathname.includes('applications')) {
      setParsedResource('application')
    }
    if (location.pathname.includes('services')) {
      setParsedResource('service')
    }
  }, [location])

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }

    if (parsedResource !== 'service' && parsedResource !== 'application') {
      setError(`Resource does not support variables.`)
    } else {
      setError(null)
    }
  }, [parsedResource])

  useEffect(() => {
    const tempTargetOptions: OptionProps[] = []
    if (staticApplications && application) {
      // TO DO: implement logic for target options when API returns the data
    }

    if (staticServices && service) {
      const serviceOptions = staticServices?.types?.find(
        (serviceOption: any) => serviceOption.value === service?.type
      )
      if (!serviceOptions) return
      const serviceVersionOptions = serviceOptions.supported_versions.find(
        (version: any) => version?.version === service?.version
      )

      if (serviceVersionOptions?.configuration_files?.length) {
        tempTargetOptions.push({
          label: 'Configuration files',
          value: SdkModels.VariableTarget.ResourceConfigFile,
        })
        const versionConfigFilesOptions: OptionProps[] =
          serviceVersionOptions.configuration_files.map(
            (configFile: string) => ({ label: configFile, value: configFile })
          )
        setConfigFileOptions(versionConfigFilesOptions)
      }

      if (serviceVersionOptions?.supports_os_env_vars) {
        tempTargetOptions.push({
          label: 'OS Environment variables',
          value: SdkModels.VariableTarget.OsEnvVar,
        })
      }
    }

    // only for testing in dev environment
    tempTargetOptions.push({
      label: 'OS Environment variables',
      value: SdkModels.VariableTarget.OsEnvVar,
    })

    setTargetOptions(tempTargetOptions)
  }, [staticApplications, staticServices, service, application])

  return (
    <Container noTopMargin>
      {error ? (
        <Alert alertDescription={error} type="error" />
      ) : (
        <FormProvider {...useFormMethods}>
          <Steppers<VariableProps>
            useFormMethods={useFormMethods}
            steppersData={steppers}
            onSubmit={submitForm}
            submitting={isCreating}
            onCancel={backToVariableList}
            error={formError}
          />
        </FormProvider>
      )}
    </Container>
  )
}

export default CreateVariableForm
