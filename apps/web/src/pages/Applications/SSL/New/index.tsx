import React, { useEffect } from 'react'
import { useForm, Controller, FormProvider } from 'react-hook-form'

import { SdkModels } from '@devopness/sdk-js'

import { GridButtons, CancelButton, ConfirmButton } from './styled'
import { useSSL } from 'src/app/redux/ssl'
import {
  Label,
  Input,
  Select,
  Text,
  Container,
  Button,
  Alert,
} from 'src/components/Forms'
import useFormError from 'src/hooks/useFormError'
import useLocation from 'src/hooks/useLocation'
import useApplication from 'src/services/hooks/application'
import useEnvironment from 'src/services/hooks/environment'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'
import { isValidAction } from 'src/utils/type-guards'

interface FormData {
  domain: string
  issuer: {
    label: string
    value: SdkModels.SslCertificateIssuer
  }
}

interface SSLFormProps {
  projectId: string
  environmentId: string
  applicationId: string
}

function SSLForm({ projectId, environmentId, applicationId }: SSLFormProps) {
  const { navigate } = useLocation()
  const { data: application } = useApplication(int(applicationId))
  const { data: environment } = useEnvironment(int(environmentId))
  const userPermissions = environment?.current_user_permissions

  const { addSSL, ssl, resetSSLError, resetSSLData } = useSSL()

  const useFormMethods = useForm<FormData>()
  const {
    handleSubmit,
    control,
    formState,
    setError,
    setValue,
    getValues,
    register,
  } = useFormMethods

  const fieldList: string[] = Object.keys(getValues())
  useFormError(ssl.error, setError, fieldList, resetSSLError)

  const onSubmit = (formData: FormData): void => {
    const sslCertificateCreate: SdkModels.SslCertificateApplicationCreate = {
      domains: [
        formData.domain,
      ],
      issuer: formData.issuer.value,
      type: SdkModels.SslCertificateType.SingleDomain,
      validation_level: SdkModels.SslCertificateValidationLevel.DV,
    }

    addSSL(Number(applicationId), sslCertificateCreate)
  }

  const onCancel = (): void => {
    navigate(
      `/projects/${projectId}/environments/${environmentId}/applications/${applicationId}/`
    )
  }

  const SSL_CERTIFICATE_ISSUERS = [
    {
      label: `Let's Encrypt`,
      value: SdkModels.SslCertificateIssuer.LetsEncrypt,
    },
  ]

  useEffect(() => {
    if (ssl.success && isValidAction(ssl.actionId)) {
      navigate(
        joinPaths([
          '/',
          'actions',
          String(ssl.actionId) as ':actionId',
        ])
      )
    }
    return () => {
      resetSSLData()
    }
  }, [
    ssl.success,
    ssl.actionId,
  ])

  useEffect(() => {
    if (application) {
      if (application.domain_name) {
        setValue('domain', application.domain_name)
      }
    }
  }, [
    application,
  ])

  useEffect(() => {
    if (environment && !userPermissions?.includes('application:update'))
      navigate(
        `/projects/${projectId}/environments/${environmentId}/applications/${applicationId}/`
      )
  }, [
    environment,
  ])

  return (
    <FormProvider {...useFormMethods}>
      <Container noTopMargin>
        <Alert
          type={'warning'}
          alertDescription={`
          DNS records must be properly configured for your domain when enabling
          the SSL certificate, otherwise the certificate will not work. A Cron Job
          will be automatically created to renew the license when its necessary.
        `}
        />
        <form onSubmit={handleSubmit(onSubmit)}>
          <Text
            title="Increase the security of your application with a SSL Certificate"
            subTitle={`
            Secure the communication between your users and the website ensuring that
            data including usernames, passwords, and credit card information is sent without
            the risk of interception.
          `}
          />

          <Label value="Domain" />
          <Input
            type="text"
            key="domain"
            name="domain"
            error={formState.errors?.domain}
            inputref={register({ required: true })}
            readOnly
          />
          <Label
            key="issuer_label"
            value="Certificate Authority"
            help
            helpValue={`
            Let's Encrypt is a free, automated, and open certificate authority brought to you
            by the nonprofit Internet Security Research Group (ISRG). With this certificate you
            can have temporary SSL, but renewable, certificate in your domain without cost.
          `}
          />
          <Controller
            control={control}
            render={({ ref, ...controllerProps }) => (
              <Select
                inputref={ref}
                options={SSL_CERTIFICATE_ISSUERS}
                error={formState.errors?.issuer}
                {...controllerProps}
              />
            )}
            key="issuer"
            name="issuer"
            rules={{ required: true }}
            defaultValue={SSL_CERTIFICATE_ISSUERS[0]}
          />

          <GridButtons>
            <CancelButton>
              <Button
                type="button"
                disabled={ssl.loading}
                buttonType="outlinedSecondary"
                onClick={onCancel}
              >
                CANCEL
              </Button>
            </CancelButton>
            <ConfirmButton>
              <Button
                type="submit"
                disabled={ssl.loading}
                loading={ssl.loading}
              >
                CONFIRM
              </Button>
            </ConfirmButton>
          </GridButtons>
        </form>
      </Container>
    </FormProvider>
  )
}

export default SSLForm
