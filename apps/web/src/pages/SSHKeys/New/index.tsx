import React, { useState, useEffect } from 'react'
import { navigate } from '@reach/router'
import {
  useForm,
  FormProvider,
  useFormContext
} from 'react-hook-form'
import { SdkModels } from '@devopness/sdk-js'

import { getImageAssetURLFor } from '../../../helpers/assets'

import { useProjects } from '../../../app/redux/projects'
import { useSSHKeys } from '../../../app/redux/ssh-keys'

import { Container } from '../../../components/Forms'
import Steppers, { StepperDataProps } from '../../../components/Forms/Steppers'

import BuildingStep from './BuildingStep'
import EnvironmentStepUtils from '../../../utils/EnvironmentStepUtils'

const EMPTY_SERVERS = getImageAssetURLFor('servers_module.svg')

interface SSHKeyFormProps {
  type: {
    label: string;
    value: any;
  };
  name: string;
  public_key: string;
  to_os_user: string;
  environment: any;
}

const NewSSHKey = () => {
  const [submitting, setSubmitting] = useState(false)

  const useFormMethods = useForm<SSHKeyFormProps>({
    defaultValues: {
      name: undefined,
      public_key: undefined,
      environment: undefined,
    },
    mode: 'onBlur'
  })

  const { openedProject } = useProjects()
  const { addSSHKeys, sshKeys, resetSSHKeysError } = useSSHKeys()

  const { error, success } = sshKeys

  const onSubmit = (data: SSHKeyFormProps) => {
    const { name, public_key, environment } = data

    const sshkeyData: SdkModels.SshKeyCreate = {
      name: name,
      public_key: public_key,
      environments: [{
        id: environment?.value,
        servers: environment?.servers
      }]
    }

    addSSHKeys(sshkeyData)
    setSubmitting(true)
  }

  const onCancel = () => {
    navigate(`/projects/${openedProject.data?.id}/ssh-keys/`)
  }

  useEffect(() => {
    setSubmitting(false)

    if (success) {
      navigate(`/projects/${openedProject.data?.id}/ssh-keys/`)
    }
    return () => {
      resetSSHKeysError()
    }
  }, [error, success])

  const steppers: StepperDataProps<SSHKeyFormProps>[] = [
    {
      label: 'Building',
      component: <BuildingStep useFormContext={useFormContext} />,
      validateFields: [
        'name',
        'public_key',
        'to_os_user'
      ]
    },
    {
      label: 'Environment',
      component: <EnvironmentStepUtils
        headerTitle='In which environment this key will be inserted?'
        headerSubTitle='Select at least one server for the chosen environment.'
        skeletonImage={EMPTY_SERVERS}
        disabledTable={submitting}
      />,
      validateFields: ['environment']
    }
  ]

  const externalStepValidation = (stepNumber: number) => {
    const { environment }: string | any = useFormMethods.getValues()

    switch (stepNumber) {
      case 1:
        if (environment !== null && environment?.servers.length === 0) {
          useFormMethods.setError('environment', {
            type: 'manual',
            message: 'A environment must have at least one server checked.'
          })
          useFormMethods.setError('servers', {
            type: 'manual',
            message: 'You need to select a server!'
          })
          return false
        }
        return true
      default:
        return true
    }
  }

  return (
    <Container noTopMargin>
      <FormProvider {...useFormMethods}>
        <Steppers<SSHKeyFormProps>
          useFormMethods={useFormMethods}
          steppersData={steppers}
          onSubmit={onSubmit}
          onCancel={onCancel}
          submitting={submitting}
          error={error}
          success={success}
          externalStepValidation={externalStepValidation}
        />
      </FormProvider>
    </Container>
  )
}

export default NewSSHKey
