import React, { useCallback, useEffect, useState, Fragment } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import { Controller, useFormContext } from 'react-hook-form'

import branchStepImage from 'assets/images/deploy_application.png'

import { useRepositories } from 'src/app/redux/repositories'
import { useApplications } from 'src/app/redux/applications'

import { Text, Label, Illustration } from 'src/components/Forms'
import SelectCustom, { OptionProps } from 'src/components/Forms/SelectCustom'

import { Img } from './styled'

const handleFormatSelectData = (branch: SdkModels.RepositoryBranch) => {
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
    option.labelDescription = `(${branch.commit.hash.slice(0, 8)}) ${branch.commit.message
    }`
  }

  return option
}

const BranchStep = () => {
  const [branchOptions, setBranchOptions] = useState<OptionProps[]>([])

  const { openedApplication } = useApplications()
  const { fetchRepository, openedRepository, resetOpenedRepository } =
    useRepositories()
  const { control, setValue, formState, setError, clearErrors } =
    useFormContext()
  useEffect(() => {
    if (openedRepository?.error) {
      setError('apiError', {
        type: 'custom',
        message: openedRepository.error.message,
      })
    } else if (openedRepository.error?.message?.apiError) {
      clearErrors('apiError')
    }
  }, [openedRepository?.error])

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

        if (lastDeploy && lastDeploy.action_data && lastDeploy.action_data.commit && lastDeploy.action_data.commit.branch) {
          const branchFound = repository.branches.find((branch) => {
            return branch.name === lastDeploy.action_data.commit.branch
          })

          return branchFound || null
        }
        return null
      }

      return null
    },
    [openedApplication.data]
  )

  const handleBranchSelectOptions = (repository: SdkModels.Repository) => {
    const lastDeployment: SdkModels.RepositoryBranch | null =
      handleFindLastDeployment(repository)

    if (lastDeployment) {
      const optionDefault = handleFormatSelectData(lastDeployment)
      setValue('branch', optionDefault)
    }

    if (Array.isArray(repository.branches)) {
      const branchOptions = repository.branches.map(handleFormatSelectData)

      setBranchOptions(branchOptions)
    }
  }

  useEffect(() => {
    if (openedRepository.data) {
      handleBranchSelectOptions(openedRepository.data)
    }
  }, [openedRepository.data])

  useEffect(() => {
    if (openedApplication.data) {
      handleFetchRepository(openedApplication.data)
    }

    return () => {
      resetOpenedRepository()
    }
  }, [openedApplication.data])
  return (
    <Fragment>
      <Text
        title="Select a branch"
        subTitle={`
          Choosing a branch we gonna use the head commit and in the next step you can
          confirm the information to deploy it.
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
              formState.errors?.apiError ||
              formState.errors?.branch ||
              formState.errors?.hash
            }
            isLoading={openedRepository.loading}
            {...controllerProps}
          />
        )}
        key="branch"
        name="branch"
        rules={{ required: true }}
        defaultValue={null}
      />
    </Fragment>
  )
}

export default BranchStep
