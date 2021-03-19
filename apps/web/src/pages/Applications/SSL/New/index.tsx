import React, { useEffect } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import { navigate } from '@reach/router'
import { useForm, Controller } from 'react-hook-form'

import { useApplications } from 'src/app/redux/applications'
import { useSSL } from 'src/app/redux/ssl'

import useFormError from 'src/hooks/useFormError'

import {
  Label,
  Input,
  Select,
  Text,
  Container,
  Button,
  Alert
} from 'src/components/Forms'

import {
  GridButtons,
  CancelButton,
  ConfirmButton,
} from './styled'

interface FormData {
  domain: string;
  issuer: {
    label: string;
    value: SdkModels.SslCertificateIssuer
  };
};

interface SSLFormProps {
  projectId: string;
  environmentId: string;
  applicationId: string;
}

const SSLForm = ({ projectId, environmentId, applicationId }: SSLFormProps) => {
  const { openedApplication } = useApplications()
  const {
    addSSL,
    ssl,
    resetSSLError,
    resetSSLData
  } = useSSL()

  const {
    handleSubmit,
    control,
    errors,
    setError,
    setValue,
    getValues
  } = useForm<FormData>()

  const fieldList: string[] = Object.keys(getValues())
  useFormError(ssl.error, setError, fieldList, resetSSLError)

  const onSubmit = (formData: FormData): void => {
    const sslCertificateCreate: SdkModels.SslCertificateCreate = {
      domains: [formData.domain],
      issuer: formData.issuer.value,
      type: SdkModels.SslCertificateType.SingleDomain,
      validation_level: SdkModels.SslCertificateValidationLevel.DV,
    }

    addSSL(Number(applicationId), sslCertificateCreate)
  }

  const onCancel = (): void => {
    navigate(`/projects/${projectId}/environments/${environmentId}/applications/${applicationId}/`)
  }

  const SSLCertificateIssuers = [
    {
      label: `Let's Encrypt`,
      value: SdkModels.SslCertificateIssuer.LetsEncrypt
    }
  ]

  useEffect(() => {
    if (ssl.success) {
      ssl.actionId && navigate(`/actions/${ssl.actionId}/`)
    }
    return () => {
      resetSSLData()
    }
  }, [ssl.success])

  useEffect(() => {
    if (openedApplication.data !== null) {
      const application: SdkModels.Application = openedApplication.data
      if (application.domain_name) {
        setValue('domain', application.domain_name)
      }
    }
  }, [openedApplication.data])

  return (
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
          title='Increase the security of your application with a SSL Certificate'
          subTitle={`
            Secure the communication between your users and the website ensuring that
            data including usernames, passwords, and credit card information is sent without
            the risk of interception.
          `}
        />

        <Label value='Domain' />
        <Controller
          defaultValue={''}
          as={<Input type='text' />}
          key='domain'
          name='domain'
          control={control}
          error={errors?.domain}
          rules={{ required: true }}
          disabled
        />

        <Label
          key='issuer_label'
          value='Certificate Authority'
          help
          helpValue={`
            Let's Encrypt is a free, automated, and open certificate authority brought to you
            by the nonprofit Internet Security Research Group (ISRG). With this certificate you
            can have temporary SSL, but renewable, certificate in your domain without cost.
          `}
        />
        <Controller
          as={<Select />}
          key='issuer'
          name='issuer'
          options={SSLCertificateIssuers}
          defaultValue={SSLCertificateIssuers[0]}
          error={errors?.issuer}
          rules={{ required: true }}
          control={control}
        />

        <GridButtons>
          <CancelButton>
            <Button
              type='button'
              disabled={ssl.loading}
              buttonType='outlinedSecondary'
              onClick={onCancel}
            >
              CANCEL
            </Button>
          </CancelButton>
          <ConfirmButton>
            <Button
              type='submit'
              disabled={ssl.loading}
              loading={ssl.loading}
            >
              CONFIRM
            </Button>
          </ConfirmButton>
        </GridButtons>

      </form>
    </Container>
  )
}

export default SSLForm
