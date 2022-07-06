import React, { useEffect } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import { useForm, FormProvider } from 'react-hook-form'

import { useDeployments } from 'src/app/redux/deployments'
import { Container, Steppers } from 'src/components/Forms'
import useLocation from 'src/hooks/useLocation'
import { useNotifications } from 'src/hooks/notification'

import BranchStep from './BranchStep'
import Deploytep from './DeployStep'

export interface DeployFormProps {
  branch: {
    icon: string
    label: string
    value: SdkModels.RepositoryBranch
  }
}

interface DeployProps {
  projectId: string
  environmentId: string
  applicationId: string
}

const DeployForm = ({ applicationId }: DeployProps) => {
  const useFormMethods = useForm<DeployFormProps>({ mode: 'onBlur' })
  const { navigate, location } = useLocation()
  const {
    addApplicationDeployment,
    applicationDeployments,
    resetApplicationDeployments,
  } = useDeployments()
  const { notifySuccess } = useNotifications()

  const onSubmit = (formData: DeployFormProps): void => {
    const { name, commit } = formData.branch.value

    if (name && commit) {
      const createData: SdkModels.ApplicationDeployment = {
        type: SdkModels.DeploymentType.Deploy,
        branch: name,
      }

      addApplicationDeployment(applicationId, createData)
    }
  }

  useEffect(() => {
    if (applicationDeployments.success) {
      notifySuccess('Deployment triggered, please wait.')
    }
  }, [applicationDeployments.success])

  const onCancel = () => {
    const { previous_pathname } = location.state
    if (previous_pathname) {
      navigate(previous_pathname)
    } else {
      const backToApplicationDetails = '../'
      navigate(backToApplicationDetails)
    }
  }

  const steppers = [
    {
      label: 'Branch',
      component: <BranchStep key="branch_step" />,
      validateFields: ['branch'],
    },
    {
      label: 'Deploy',
      component: <Deploytep key="deploy_step" />,
      validateFields: [],
    },
  ]

  useEffect(() => {
    if (applicationDeployments.success) {
      applicationDeployments.actionId &&
        navigate(`/actions/${applicationDeployments.actionId}/`)
    }

    return function clearApplicationDeploymentData() {
      resetApplicationDeployments()
    }
  }, [applicationDeployments.success])

  return (
    <Container noTopMargin>
      <FormProvider {...useFormMethods}>
        <Steppers<DeployFormProps>
          useFormMethods={useFormMethods}
          steppersData={steppers}
          onSubmit={onSubmit}
          onCancel={onCancel}
          submitting={applicationDeployments.loading}
          error={applicationDeployments.error}
          success={applicationDeployments.success}
        />
      </FormProvider>
    </Container>
  )
}

export default DeployForm
