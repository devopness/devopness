import React, { useEffect } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import { useForm, FormProvider } from 'react-hook-form'
import { navigate } from '@reach/router'

import { useApplications } from 'src/app/redux/applications'
import { useDeployments } from 'src/app/redux/deployments'

import { Container, Steppers } from 'src/components/Forms'

import BranchStep from './BranchStep'
import Deploytep from './DeployStep'

export interface DeployFormProps {
  branch: {
    icon: string;
    label: string;
    value: SdkModels.RepositoryBranch;
  };
}

interface DeployProps {
  projectId: string;
  environmentId: string;
  applicationId: string;
}

const DeployForm = ({ projectId, environmentId, applicationId }: DeployProps) => {
  const useFormMethods = useForm<DeployFormProps>({ mode: 'onBlur' })

  const { openedApplication } = useApplications()
  const {
    addApplicationDeployment,
    applicationDeployments,
    resetApplicationDeployments
  } = useDeployments()

  const onSubmit = (formData: DeployFormProps): void => {
    const { name, commit } = formData.branch.value

    if (name && commit) {
      const createData: SdkModels.DeploymentCreate = {
        type: SdkModels.DeploymentType.Deploy,
        branch: name,
        hash: commit.hash
      }

      addApplicationDeployment(applicationId, createData)
    }
  }

  const onCancel = () => {
    navigate(`/projects/${projectId}/environments/${environmentId}/applications/${applicationId}/`)
  }

  const steppers = [
    {
      label: 'Branch',
      component: <BranchStep
        key='branch_step'
        openedApplication={openedApplication.data}
      />,
      validateFields: ['branch']
    },
    {
      label: 'Deploy',
      component: <Deploytep
        key='deploy_step'
        openedApplication={openedApplication.data}
      />,
      validateFields: []
    },
  ]

  useEffect(() => {
    if (applicationDeployments.success) {
      applicationDeployments.actionId && navigate(`/actions/${applicationDeployments.actionId}/`)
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
