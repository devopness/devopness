import React, { useState, useEffect, useRef } from 'react'
import { FormProvider, useForm } from 'react-hook-form'

import type { SdkExceptions } from '@devopness/sdk-js'
import { SdkModels } from '@devopness/sdk-js'

import TargetStep from './TargetStep'
import VariableStep from './VariableStep'
import type { OptionProps } from 'src/components/Forms'
import { Alert, Container, Loading } from 'src/components/Forms'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import Steppers from 'src/components/Forms/Steppers'
import { useNotifications } from 'src/hooks/notification'
import useLocation from 'src/hooks/useLocation'
import useApplication from 'src/services/hooks/application'
import useEnvironment from 'src/services/hooks/environment'
import useService from 'src/services/hooks/service'
import useStaticApplications from 'src/services/hooks/staticApplications'
import useStaticServices from 'src/services/hooks/staticServices'
import useVariable from 'src/services/hooks/variable'
import int from 'src/utils/int'

interface RemoveVariableFormProps {
  environmentId: string
  applicationId: string
  serviceId: string
  variableId: string
}

interface VariableProps {
  target: OptionProps
  configurationFile: OptionProps
  key: string
  value: string
}

const CreateVariableForm = ({
  environmentId,
  applicationId,
  serviceId,
  variableId,
}: RemoveVariableFormProps) => {
  const [
    parsedResource,
    setParsedResource,
  ] = useState<string>('')
  const [
    readOnlyInformation,
    setReadOnlyInformation,
  ] = useState<boolean>(false)
  const { navigate, location } = useLocation()
  const [
    error,
    setError,
  ] = useState<string | null>(null)
  const [
    formError,
    setFormError,
  ] = useState<SdkExceptions.ErrorResponseData | null | undefined>(null)
  const [
    targetOptions,
    setTargetOptions,
  ] = useState<OptionProps[]>([])
  const [
    configFileOptions,
    setConfigFileOptions,
  ] = useState<OptionProps[]>([])
  const [
    configFileDefault,
    setConfigFileDefault,
  ] = useState<OptionProps | undefined | null>(undefined)
  const {
    isUpdating,
    isLoading: isLoadingVariable,
    update,
    data: variable,
  } = useVariable(Number(variableId), { revalidateOnFocus: false })
  const { data: environment, isLoading: isLoadingEnvironment } = useEnvironment(
    int(environmentId),
    { revalidateOnFocus: false }
  )
  const { staticApplications, isLoading: isLoadingStaticApplications } =
    useStaticApplications(parsedResource === 'application', {
      revalidateOnFocus: false,
    })
  const { staticServices, isLoading: isLoadingStaticServices } =
    useStaticServices(parsedResource === 'service', {
      revalidateOnFocus: false,
    })
  const { notifySuccess } = useNotifications()
  const { data: application } = useApplication(
    applicationId ? Number(applicationId) : 0,
    { revalidateOnFocus: false }
  )
  const { data: service } = useService(serviceId ? Number(serviceId) : 0, {
    revalidateOnFocus: false,
  })
  const isFirstRender = useRef(true)

  const useFormMethods = useForm<VariableProps>({
    defaultValues: {
      target: undefined,
      configurationFile: undefined,
      key: undefined,
      value: undefined,
    },
    mode: 'onBlur',
  })

  const watchTarget = useFormMethods.watch('target') as OptionProps

  const backToVariableList = () => navigate(`../${variableId}`)

  const handleTargetValue = (target: string, configFile: string) =>
    target === SdkModels.VariableTarget.OsEnvVar
      ? (target as SdkModels.VariableTarget)
      : (configFile as SdkModels.VariableTarget)

  const submitForm = async (newData: Record<string, any>) => {
    update(
      {
        variableId: Number(variable?.id ?? variableId),
        variableUpdate: {
          id: variable?.id!,
          target: handleTargetValue(
            newData?.target?.value,
            newData?.configurationFile?.value
          ),
          type: variable?.type ?? SdkModels.VariableType.Variable,
          key: newData?.key,
          value: newData?.value,
          hidden: false,
        },
      },
      () => {
        notifySuccess(
          parsedResource === 'application'
            ? 'Variable updated. A new deployment is required for your changes to take effect.'
            : 'Variable updated. You need to restart or reload the service for your changes to take effect.'
        )
        backToVariableList()
      },
      (error) => {
        setFormError(error)
      }
    )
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
          readOnlyInformation={readOnlyInformation}
        />
      ),
      validateFields: [
        'target',
      ],
    },
    {
      label: 'Variable',
      component: (
        <VariableStep
          resource={parsedResource}
          configFileOptions={configFileOptions}
          configFileDefault={configFileDefault}
          readOnlyInformation={readOnlyInformation}
        />
      ),
      validateFields:
        watchTarget?.value !== SdkModels.VariableTarget.OsEnvVar
          ? [
              'configuration_file',
              'key',
              'value',
            ]
          : [
              'key',
              'value',
            ],
    },
  ]

  useEffect(() => {
    if (location.pathname.includes('applications')) {
      setParsedResource('application')
    }
    if (location.pathname.includes('services')) {
      setParsedResource('service')
    }
  }, [
    location,
  ])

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
  }, [
    environment,
    isLoadingEnvironment,
  ])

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
  }, [
    parsedResource,
  ])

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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    staticApplications,
    staticServices,
    service,
    application,
  ])

  useEffect(() => {
    if (variable) {
      const { target, key, value } = variable
      useFormMethods.setValue('key', key)
      useFormMethods.setValue('value', value)
      if (targetOptions.length) {
        let targetOption =
          targetOptions.find((option) => option.value === target) ?? undefined
        if (!targetOption) {
          targetOption =
            targetOptions.find(
              (option) =>
                option.value === SdkModels.VariableTarget.ResourceConfigFile
            ) ?? undefined
        }
        useFormMethods.setValue('target', targetOption)
        if (targetOption?.value !== SdkModels.VariableTarget.OsEnvVar) {
          setReadOnlyInformation(true)
        }
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    variable,
    targetOptions,
  ])

  useEffect(() => {
    if (variable) {
      const { target } = variable
      if (target !== SdkModels.VariableTarget.OsEnvVar) {
        const defaultConfigurationFile: OptionProps = {
          label: target,
          value: target,
        }

        setConfigFileDefault(defaultConfigurationFile)
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    variable?.target,
    configFileOptions,
  ])

  if (isLoadingVariable) {
    return (
      <Container noTopMargin>
        <Loading />
      </Container>
    )
  }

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
            submitting={isUpdating}
            onCancel={backToVariableList}
            error={formError}
          />
        </FormProvider>
      )}
    </Container>
  )
}

export default CreateVariableForm
