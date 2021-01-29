import React, {
  useCallback,
  useEffect,
  useState,
  memo,
  Fragment
} from 'react'
import { SdkModels } from '@devopness/sdk-js'
import { Controller, useFormContext } from 'react-hook-form'

import branchStepImage from 'assets/images/deploy_application.png'

import { useRepositories } from '../../../../app/redux/repositories'

import { Text, Label, SelectCustom, Illustration } from '../../../../components/Forms'

import { Img } from './styled'

interface Application extends SdkModels.Application {
  last_deployments?: {
    live: SdkModels.Deployment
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

const BranchStep = (props: BranchStepProps) => {
  const [branchOptions, setBranchOptions] = useState<OptionsProps[]>([])

  const {
    fetchRepository,
    openedRepository,
    resetOpenedRepository
  } = useRepositories()

  const { control, errors, setValue } = useFormContext()

  const handleFetchRepository = useCallback(() => {
    const application: SdkModels.Application = props.openedApplication

    if (application?.source_provider && application?.repository_owner && application?.repository_name) {
      fetchRepository({
        providerId: application?.source_provider?.id,
        repositoryOwner: application?.repository_owner,
        repositoryName: application?.repository_name,
      })
    }
  }, [props.openedApplication])

  const handleFindLastDeployment = useCallback((repository: SdkModels.Repository): SdkModels.Repository | null => {
    if (props.openedApplication?.last_deployments?.live) {
      const lastDeploy = props.openedApplication?.last_deployments?.live
      const branch = repository.branches?.find(branch => (branch.name === lastDeploy.commit.branch))

      return branch || null
    }

    return null
  }, [props.openedApplication])

  const handleFormatSelectData = useCallback((branch: SdkModels.RepositoryBranch) => ({
    icon: 'branch',
    branch: `${branch.name}`,
    commit: `(${branch.commit?.hash?.slice(0, 8)}) ${branch.commit?.message}`,
    value: branch
  }), [])

  const handleBranchSelectOptions = useCallback(() => {
    const repository: SdkModels.Repository = openedRepository.data

    const branchOptions: OptionsProps[] = repository.branches?.map(handleFormatSelectData) || []
    const lastDeployment = handleFindLastDeployment(repository)

    if (lastDeployment) {
      const optionDefault = handleFormatSelectData(lastDeployment)
      setValue('branch', optionDefault)
    }
    setBranchOptions(branchOptions)
  }, [openedRepository.data])

  useEffect(() => {
    if (openedRepository.data) {
      handleBranchSelectOptions()
    }
  }, [openedRepository.data])

  useEffect(() => {
    handleFetchRepository()

    return () => {
      resetOpenedRepository()
    }
  }, [props.openedApplication])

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
        as={<SelectCustom isLoading={openedRepository?.loading} />}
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

export default memo(BranchStep)
