import React, { useEffect } from 'react'
import { useForm, FormProvider } from 'react-hook-form'

import { SdkModels } from '@devopness/sdk-js'

import BranchStep from './BranchStep'
import DeployStep from './DeployStep'
import { useDeployments } from 'src/app/redux/deployments'
import { Container, Steppers } from 'src/components/Forms'
import { useNotifications } from 'src/hooks/notification'
import useLocation from 'src/hooks/useLocation'

export interface DeployFormProps {
  branch: {
    icon: string
    label: string
    value: SdkModels.RepositoryBranch
  }
  pipeline: {
    icon: string
    label: string
    value: SdkModels.Pipeline
  }
}

interface DeployProps {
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
    const { id: pipelineId } = formData.pipeline.value

    if (name && commit) {
      const createData: SdkModels.DeploymentApplicationCreate = {
        type: SdkModels.DeploymentType.Deploy,
        branch: name,
        pipeline_id: pipelineId,
      }

      addApplicationDeployment(applicationId, createData)
    }
  }

  useEffect(() => {
    if (applicationDeployments.success) {
      notifySuccess('Deployment triggered, please wait.')
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    applicationDeployments.success,
  ])

  const onCancel = () => {
    const previous_pathname = location.state?.previous_pathname
    if (previous_pathname) {
      navigate(previous_pathname)
    } else {
      const backToApplicationDetails = '../'
      navigate(backToApplicationDetails)
    }
  }

  const steppers = [
    {
      label: 'Branch and pipeline',
      component: <BranchStep key="branch_step" applicationId={applicationId} />,
      validateFields: [
        'branch',
        'pipeline',
      ],
    },
    {
      label: 'Deploy',
      component: <DeployStep key="deploy_step" />,
      validateFields: [],
    },
  ]

  useEffect(() => {
    if (applicationDeployments.success) {
      applicationDeployments.actionId &&
        navigate(`/actions/${applicationDeployments.actionId}/`)
    }
    if (applicationDeployments.error) {
    }

    return function clearApplicationDeploymentData() {
      resetApplicationDeployments()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    applicationDeployments.success,
    applicationDeployments.error,
  ])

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
