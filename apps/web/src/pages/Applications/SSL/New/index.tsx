import React, { useEffect, useState } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import { navigate } from '@reach/router'
import { useForm, Controller } from 'react-hook-form'

import { useProjects } from '../../../../app/redux/projects'
import { useApplications } from '../../../../app/redux/applications'
import { useSSL } from '../../../../app/redux/ssl'

import useFormError from '../../../../hooks/useFormError'

import {
  Label,
  Input,
  Select,
  Text,
  Container,
  Button,
  Alert
} from '../../../../components/Forms'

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

const NewSSL: React.FC = (): JSX.Element => {
  const [submitting, setSubmitting] = useState<boolean>(false)

  const { openedProject } = useProjects()
  const { openedApplication, fetchApplications } = useApplications()
  const {
    addSSL,
    ssl,
    resetSSLError
  } = useSSL()

  const {
    handleSubmit,
    control,
    errors,
    setError,
    setValue,
    getValues
  } = useForm<FormData>()

  const { error, success } = ssl

  const fieldList: string[] = Object.keys(getValues())
  useFormError(error, setError, fieldList, resetSSLError)

  const onSubmit = (data: FormData): void => {
    const sslCertificateCreate: SdkModels.SslCertificateCreate = {
      domains: [data.domain],
      issuer: data.issuer.value,
      type: SdkModels.SslCertificateType.SingleDomain,
      validation_level: SdkModels.SslCertificateValidationLevel.DV,
    }

    setSubmitting(true)
    addSSL(openedApplication.data?.id, sslCertificateCreate)
  }

  const onCancel = (event: any): void => {
    event.preventDefault()
    navigate(`/projects/${openedProject.data?.id}/applications/${openedApplication.data?.id}/`)
  }

  const SSLCertificateIssuers = [
    {
      label: `Let's Encrypt`,
      value: SdkModels.SslCertificateIssuer.LetsEncrypt
    }
  ]

  useEffect(() => {
    if (success) {
      fetchApplications()
      navigate(`/projects/${openedProject.data?.id}/applications/${openedApplication.data?.id}/`)
    }
    setSubmitting(false)
  }, [error, success])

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
              disabled={submitting}
              buttonType='outlinedSecondary'
              onClick={(event) => onCancel(event)}
            >
              CANCEL
            </Button>
          </CancelButton>
          <ConfirmButton>
            <Button
              type='submit'
              disabled={submitting}
              loading={submitting}
            >
              CONFIRM
            </Button>
          </ConfirmButton>
        </GridButtons>

      </form>
    </Container>
  )
}

export default NewSSL
