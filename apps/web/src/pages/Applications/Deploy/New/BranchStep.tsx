import React, {
  useCallback,
  useEffect,
  useState,
  Fragment
} from 'react'
import { SdkModels } from '@devopness/sdk-js'
import { Controller, useFormContext } from 'react-hook-form'

import branchStepImage from 'assets/images/deploy_application.png'

import { useRepositories } from 'src/app/redux/repositories'

import { Text, Label, SelectCustom, Illustration } from 'src/components/Forms'

import { Img } from './styled'

interface Application extends SdkModels.Application {
  last_deployments?: {
    live?: SdkModels.Deployment
  }
}
interface BranchStepProps {
  openedApplication: Application;
}

interface OptionsProps {
  icon?: string;
  branch?: string;
  commit?: string;
  value: any;
}

const handleFormatSelectData = (branch: SdkModels.RepositoryBranch) => {
  let branchData: string = '-'
  let commitData: string = '-'

  if (branch.name) {
    branchData = branch.name
  }
  if (branch.commit && branch.commit.hash && branch.commit.message) {
    commitData = `(${branch.commit.hash.slice(0, 8)}) ${branch.commit.message}`
  }
  return {
    icon: 'branch',
    branch: branchData,
    commit: commitData,
    value: branch
  }
}

const BranchStep = ({ openedApplication }: BranchStepProps) => {
  const [branchOptions, setBranchOptions] = useState<OptionsProps[]>([])

  const {
    fetchRepository,
    openedRepository,
    resetOpenedRepository
  } = useRepositories()

  const { control, errors, setValue } = useFormContext()

  const handleFetchRepository = useCallback(() => {
    const { source_provider, repository_owner, repository_name } = openedApplication

    if (source_provider && repository_owner && repository_name) {
      fetchRepository({
        providerId: source_provider.id,
        repositoryOwner: repository_owner,
        repositoryName: repository_name,
      })
    }
  }, [openedApplication])

  const handleFindLastDeployment = useCallback((repository: SdkModels.Repository): SdkModels.RepositoryBranch | null => {
    if (openedApplication.last_deployments && Array.isArray(repository.branches)) {
      const lastDeploy = openedApplication.last_deployments.live

      if (lastDeploy && lastDeploy.commit && lastDeploy.commit.branch) {
        const branchFound = repository.branches.find(branch => {
          return (branch.name === lastDeploy.commit.branch)
        })

        return branchFound || null
      }
      return null
    }

    return null
  }, [openedApplication])

  const handleBranchSelectOptions = (repository: SdkModels.Repository) => {
    const lastDeployment: SdkModels.RepositoryBranch | null = handleFindLastDeployment(repository)

    if (lastDeployment) {
      const optionDefault = handleFormatSelectData(lastDeployment)
      setValue('branch', optionDefault)
    }
    if (Array.isArray(repository.branches)) {
      const branchOptions: OptionsProps[] = repository.branches.map(handleFormatSelectData)
      setBranchOptions(branchOptions)
    }
  }

  useEffect(() => {
    if (openedRepository.data) {
      handleBranchSelectOptions(openedRepository.data)
    }
  }, [openedRepository.data])

  useEffect(() => {
    handleFetchRepository()

    return () => {
      resetOpenedRepository()
    }
  }, [openedApplication])

  return (
    <Fragment>
      <Text
        title='Select a branch'
        subTitle={`
          Choosing a branch we gonna use the head commit and in the next step you can
          confirm the information to deploy it.
        `}
      />
      <Illustration>
        <Img src={branchStepImage} />
      </Illustration>
      <Label value='Select a branch' />
      <Controller
        as={<SelectCustom isLoading={openedRepository.loading} />}
        key='branch'
        name='branch'
        options={branchOptions}
        defaultValue={null}
        error={errors?.branch || errors?.hash}
        rules={{ required: true }}
        control={control}
        blurInputOnSelect
      />
    </Fragment>
  )
}

export default BranchStep
