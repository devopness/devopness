import React, { useState, useEffect, useCallback } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import { useForm, FormProvider } from 'react-hook-form'
import { navigate } from '@reach/router'

import { useApplications } from '../../../../app/redux/applications'
import { useDeployments } from '../../../../app/redux/deployments'

import useFormError from '../../../../app/hooks/useFormError'

import { Container, Steppers } from '../../../../components/Forms'

import BranchStep from './BranchStep'
import Deploytep from './DeployStep'

export interface DeployFormProps {
  branch: {
    icon: string;
    label: string;
    value: SdkModels.RepositoryBranch;
  };
}

const DeployForm = () => {
  const [submitting, setSubmitting] = useState<boolean>(false)

  const useFormMethods = useForm<DeployFormProps>({ mode: 'onBlur' })

  const {
    openedApplication,
    resetOpenedApplication
  } = useApplications()
  const {
    addApplicationDeployment,
    applicationDeployments,
    resetDeploymentsError,
    resetApplicationDeploymentsData
  } = useDeployments()

  const { error, success } = applicationDeployments

  useFormError(error, useFormMethods.setError, resetDeploymentsError, false)

  const onSubmit = useCallback((formData: DeployFormProps): void => {
    if (formData.branch?.value?.name) {
      const createData: SdkModels.DeploymentCreate = {
        type: SdkModels.DeploymentType.Deploy,
        branch: formData.branch.value.name,
        hash: formData.branch?.value.commit?.hash
      }

      addApplicationDeployment(createData, openedApplication.id)
    }
    setSubmitting(true)
  }, [openedApplication])

  const onCancel = useCallback(() => {
    if (openedApplication?.project_id) {
      navigate(`/projects/${openedApplication.project_id}/applications/`)
    }
  }, [openedApplication])

  const steppers = [
    {
      label: 'Branch',
      component: <BranchStep
        key='branch_step'
        openedApplication={openedApplication}
      />,
      fieldsRequired: ['branch']
    },
    {
      label: 'Deploy',
      component: <Deploytep
        key='deploy_step'
        openedApplication={openedApplication}
      />,
      fieldsRequired: []
    },
  ]

  useEffect(() => {
    if (success && openedApplication && applicationDeployments.data) {
      const projectId = openedApplication.project_id
      const applicationId = openedApplication.id
      const deployId = applicationDeployments.data.id

      navigate(`/projects/${projectId}/applications/${applicationId}/deployments/${deployId}/`)
    }
    setSubmitting(false)
  }, [error, success])

  useEffect(() => {
    return () => {
      resetApplicationDeploymentsData()
      resetOpenedApplication()
    }
  }, [])

  return (
    <Container noTopMargin>
      <FormProvider {...useFormMethods}>
        <Steppers
          useFormMethods={useFormMethods}
          steppersData={steppers}
          onSubmit={onSubmit}
          onCancel={() => onCancel()}
          submitting={submitting}
          error={error}
          success={success}
        />
      </FormProvider>
    </Container>
  )
}

export default DeployForm
