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
    resetApplicationDeploymentsError,
    resetApplicationDeploymentsData
  } = useDeployments()

  const { error, success } = applicationDeployments

  useFormError(error, useFormMethods.setError, resetApplicationDeploymentsError, false)

  const onSubmit = (formData: DeployFormProps): void => {
    if (formData.branch?.value?.name) {
      const createData: SdkModels.DeploymentCreate = {
        type: SdkModels.DeploymentType.Deploy,
        branch: formData.branch.value.name,
        hash: formData.branch?.value.commit?.hash
      }

      addApplicationDeployment(createData)
    }
    setSubmitting(true)
  }

  const onCancel = useCallback(() => {
    if (openedApplication.data?.project_id) {
      navigate(`/projects/${openedApplication.data?.project_id}/applications/`)
    }
  }, [openedApplication.data])

  const steppers = [
    {
      label: 'Branch',
      component: <BranchStep
        key='branch_step'
        openedApplication={openedApplication.data}
      />,
      fieldsRequired: ['branch']
    },
    {
      label: 'Deploy',
      component: <Deploytep
        key='deploy_step'
        openedApplication={openedApplication.data}
      />,
      fieldsRequired: []
    },
  ]

  useEffect(() => {
    setSubmitting(false)
    if (success && openedApplication.data && applicationDeployments.data) {
      const projectId = openedApplication.data?.project_id
      const applicationId = openedApplication.data?.id
      const deployId = applicationDeployments.data?.id

      navigate(`/projects/${projectId}/applications/${applicationId}/deployments/${deployId}/`)
    }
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
