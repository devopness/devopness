import React, { useEffect, useState, ChangeEvent } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import { navigate } from '@reach/router'
import { useForm, Controller } from 'react-hook-form'

import { useProjects } from '../../../../app/redux/projects'
import { useApplications } from '../../../../app/redux/applications'
import { useSSL } from '../../../../app/redux/ssl'

import { useFormError } from '../../../../app/hooks/useFormError'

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
  BackButton,
  ConfirmButton,
} from './styled'

interface FormData {
  domain: string;
  issuer: {
    label: string;
    value: string
  };
};

const NewSSL: React.FC = (): JSX.Element => {
  const [submitting, setSubmitting] = useState<boolean>(false)
  const [openedApplicationData, setOpenedApplicationData] = useState<SdkModels.Application>()

  const { openedProject } = useProjects()
  const { openedApplication, fetchApplications } = useApplications()
  const {
    addSSL,
    ssl,
    fetchSSLCertificate,
    resetSSLError
  } = useSSL()

  const {
    register,
    handleSubmit,
    control,
    errors,
    setError
  } = useForm<FormData>()

  const { error, success } = ssl

  useFormError(error, setError, resetSSLError)

  const onSubmit = (data: FormData): void => {
    const { environments, servers }  = openedApplication

    const [environment] = environments
    const serversListId = servers.map((server: any) => (server.id))

    const submitData: Record<string, any> = {
      'environment_id': environment.id,
      'domains': [],
      'issuer': '',
      'type': 'single-domain',
      'validation_level': 'DV',
      'environments': [
          {
              'id': environment.id,
              'name': environment.name,
              'servers': serversListId
          }
      ]
    }

    const newCertificateSSL = {
      ...submitData,
      issuer: data.issuer.value,
      domains: [data.domain],
    }

    setSubmitting(true)
    addSSL(openedApplication.id, newCertificateSSL)
  }

  const onCancel = (event: ChangeEvent<HTMLInputElement>): void => {
    event.preventDefault()
    navigate(`/projects/${openedProject?.id}/applications/${openedApplication?.id}/`)
  }

  useEffect(() => {
    if (success) {
      fetchApplications()
      navigate(`/projects/${openedProject?.id}/applications/${openedApplication?.id}/`)
    }
    setSubmitting(false)
  }, [error, success])

  useEffect(() => {
    if (openedApplication !== null) {
      setOpenedApplicationData(openedApplication)
    }

  }, [openedApplication])

  return (
    <>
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
          <Input
            disabled
            name='domain'
            type='text'
            inputref={register({ required: true })}
            defaultValue={openedApplicationData?.domain_name}
            onChange={(event: ChangeEvent<HTMLInputElement>) => event}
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
            options={[{ label: `Let's Encrypt`, value: 'lets-encrypt' }]}
            defaultValue={{ label: `Let's Encrypt`, value: 'lets-encrypt' }}
            error={errors?.issuer}
            rules={{ required: true }}
            control={control}
          />

          <GridButtons>
            <BackButton>
              <Button
                typeSize=''
                backgroundColor=''
                borderColor=''
                icon=''
                loading={false}
                alingEnd={false}
                color=''
                type='button'
                disabled={submitting}
                buttonType='outlinedSecondary'
                onClick={(event: ChangeEvent<HTMLInputElement>) => onCancel(event)}
              >
                CANCEL
              </Button>
            </BackButton>
            <ConfirmButton>
              <Button
                typeSize=''
                backgroundColor=''
                borderColor=''
                icon=''
                alingEnd={false}
                color=''
                onClick={(event: ChangeEvent<HTMLInputElement>) => ''}
                buttonType=''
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
    </>
  )
}

export default NewSSL
