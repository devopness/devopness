import React, { useCallback, useEffect, useState, Fragment } from 'react'
import { Controller, useFormContext } from 'react-hook-form'

import type { SdkModels } from '@devopness/sdk-js'
import { ResourceType } from '@devopness/sdk-js/dist/api/generated/models'
import branchStepImage from 'assets/images/deploy_application.png'

import { Img } from './styled'
import { useApplications } from 'src/app/redux/applications'
import { useRepositories } from 'src/app/redux/repositories'
import { Text, Label, Illustration } from 'src/components/Forms'
import type { OptionProps } from 'src/components/Forms/SelectCustom'
import SelectCustom from 'src/components/Forms/SelectCustom'
import usePipelinesByResource from 'src/services/hooks/pipelinesByResource'
import int from 'src/utils/int'

interface BranchStepProps {
  applicationId: string
}

const handleFormatBranchSelectData = (branch: SdkModels.RepositoryBranch) => {
  const option: OptionProps = {
    label: '',
    iconNameLabel: 'branch',
    labelDescription: '-',
    iconNameLabelDescription: 'commit',
    value: branch,
  }

  if (branch.name) {
    option.label = branch.name
  }

  if (branch.commit && branch.commit.hash && branch.commit.message) {
    option.labelDescription = `(${branch.commit.hash.slice(0, 8)}) ${
      branch.commit.message
    }`
  }

  return option
}

const handleFormatPipelineSelectData = (
  pipeline: SdkModels.PipelineRelation
) => {
  const option: OptionProps = {
    label: '',
    iconNameLabel: 'deploy',
    labelDescription: '',
    iconNameLabelDescription: '',
    value: pipeline,
  }

  if (pipeline.name) {
    option.label = pipeline.name
  }

  return option
}

const BranchStep = ({ applicationId }: BranchStepProps) => {
  const [
    branchOptions,
    setBranchOptions,
  ] = useState<OptionProps[]>([])
  const [
    pipelineOptions,
    setPipelineOptions,
  ] = useState<OptionProps[]>([])

  const { openedApplication } = useApplications()
  const { fetchRepository, openedRepository, resetOpenedRepository } =
    useRepositories()
  const { control, setValue, formState, setError, clearErrors } =
    useFormContext()
  const {
    pipelines,
    isLoading: loadingPipelines,
    isError,
  } = usePipelinesByResource('applications', int(applicationId), 1)

  useEffect(() => {
    if (openedRepository?.error) {
      if (openedRepository?.error?.errors?.branch) {
        setError('branch', {
          type: 'custom',
          message: openedRepository?.error?.errors?.branch[0],
        })
      } else {
        setError('branchApiError', {
          type: 'custom',
          message: openedRepository.error.message,
        })
      }
    } else if (openedRepository.error?.message?.apiError) {
      clearErrors('apiError')
    }

    if (isError) {
      setError('pipelineApiError', {
        type: 'custom',
        message: String(pipelines),
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    openedRepository?.error,
    isError,
  ])

  const handleFetchRepository = useCallback(
    (application: SdkModels.Application) => {
      const { source_provider, repository_owner, repository_name } = application

      if (source_provider && repository_owner && repository_name) {
        fetchRepository({
          providerId: source_provider.id,
          repositoryOwner: repository_owner,
          repositoryName: repository_name,
        })
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  )

  const handleFindLastDeployment = useCallback(
    (repository: SdkModels.Repository) => {
      if (
        openedApplication.data &&
        openedApplication.data.last_deployments &&
        Array.isArray(repository.branches)
      ) {
        const lastDeploy = openedApplication.data.last_deployments.live

        if (
          lastDeploy &&
          lastDeploy.action_data &&
          lastDeploy.action_data.commit &&
          lastDeploy.action_data.commit.branch
        ) {
          const branchFound = repository.branches.find((branch) => {
            return branch.name === lastDeploy.action_data.commit.branch
          })

          return branchFound || null
        }
        return null
      }

      return null
    },
    [
      openedApplication.data,
    ]
  )

  const handleBranchSelectOptions = (repository: SdkModels.Repository) => {
    const lastDeployment: SdkModels.RepositoryBranch | null =
      handleFindLastDeployment(repository)

    if (lastDeployment) {
      const optionDefault = handleFormatBranchSelectData(lastDeployment)
      setValue('branch', optionDefault)
    }

    if (Array.isArray(repository.branches)) {
      const branchOptions = repository.branches.map(
        handleFormatBranchSelectData
      )

      setBranchOptions(branchOptions)
    }
  }

  const handlePipelineSelectOptions = (
    pipelines: SdkModels.PipelineRelation[]
  ) => {
    const pipelineOptions = pipelines.map(handleFormatPipelineSelectData)
    setPipelineOptions(pipelineOptions)
  }

  const setDefaultPipeline = (defaultPipeline: {
    id: number
    name: string
  }) => {
    const { id, name } = defaultPipeline
    const mockedPipeline: SdkModels.Pipeline = {
      id,
      name,
      created_at: '',
      created_by_user: { id: 0, name: '', email: '' },
      environment_id: 0,
      project_id: 0,
      resource_id: 0,
      resource_type: ResourceType.Application,
      operation: '',
      operation_human_readable: '',
      resource_type_human_readable: '',
      steps: [],
      updated_at: '',
      max_parallel_actions: 0,
      trigger_when: null,
    }

    const pipelineOption = handleFormatPipelineSelectData(mockedPipeline)

    setValue('pipeline', pipelineOption)
  }

  useEffect(() => {
    if (openedRepository.data) {
      handleBranchSelectOptions(openedRepository.data)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    openedRepository.data,
  ])

  useEffect(() => {
    if (openedApplication.data) {
      handleFetchRepository(openedApplication.data)

      if (openedApplication.data.default_pipeline) {
        setDefaultPipeline(openedApplication.data.default_pipeline)
      }
    }

    return () => {
      resetOpenedRepository()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    openedApplication.data,
  ])

  useEffect(() => {
    if (pipelines && Array.isArray(pipelines?.data)) {
      handlePipelineSelectOptions(pipelines.data)
    }
  }, [
    pipelines,
  ])

  return (
    <Fragment>
      <Text
        title="Select a branch and pipeline"
        subTitle={`
          Choosing which pipeline will run the desired branch.
        `}
      />
      <Illustration>
        <Img src={branchStepImage} />
      </Illustration>
      <Label value="Select a branch" />
      <Controller
        control={control}
        render={({ ref, ...controllerProps }) => (
          <SelectCustom
            inputref={ref}
            options={branchOptions}
            error={
              formState.errors?.branchApiError ||
              formState.errors?.branch ||
              formState.errors?.hash
            }
            isLoading={openedRepository.loading}
            onMenuOpen={() => {
              clearErrors()
            }}
            {...controllerProps}
          />
        )}
        key="branch"
        name="branch"
        rules={{ required: true }}
        defaultValue={null}
      />
      <Label value="Select a pipeline" />
      <Controller
        control={control}
        render={({ ref, ...controllerProps }) => (
          <SelectCustom
            inputref={ref}
            options={pipelineOptions}
            error={
              formState.errors?.pipelineApiError || formState.errors?.pipeline
            }
            isLoading={loadingPipelines}
            {...controllerProps}
          />
        )}
        key="pipeline"
        name="pipeline"
        rules={{ required: true }}
        defaultValue={null}
      />
    </Fragment>
  )
}

export default BranchStep
