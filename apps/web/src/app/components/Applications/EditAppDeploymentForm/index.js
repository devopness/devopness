import React, { useState, useEffect } from 'react'
import { navigate } from '@reach/router'

import get from 'lodash/get'
import slice from 'lodash/slice'

import { useForm, Controller } from 'react-hook-form'
import { useFormError } from 'src/hooks/useFormError'

import { useApplications } from 'app/redux/applications'
import { useProjects } from 'app/redux/projects'
import { useRepositories } from 'app/redux/repositories'

import FormLayout from 'app/components/core/FormLayout'
import {
  Input,
  Label
} from '../../../../components/Forms'
import Select from 'app/components/core/SelectHook'
import NumberSelect from 'app/components/core/NumberSelectHook'
import MultiSelect from 'app/components/core/MultiSelect'

import { Header, SubText, ControlContainer, Button } from './styled'

const dependenciesOptions = [
  {
    label: 'Develop',
    value: false,
  },
  {
    label: 'Production',
    value: false,
  },
]

const EditAppDeploymentForm = (props) => {
  const {
    register,
    handleSubmit,
    control,
    errors,
    setValue,
    setError,
  } = useForm()

  const { fetchRepository, openedRepository } = useRepositories()
  const {
    resetApplicationsError,
    fetchApplications,
    openedApplication,
    updateApplication,
    applications
  } = useApplications()

  const { openedProject } = useProjects()

  const [deploySettings, setDeploySettings] = useState()
  const [isUpdatingApp, setIsUpdatingApp] = useState(false)
  const [dependencies, setDependencies] = useState(dependenciesOptions)

  const [branchesOptions, setBranchesOptions] = useState([])
  const { error } = applications

  useFormError(error, setError, resetApplicationsError)

  const parseBranchesToOptions = (branches) =>
    branches.map(branch =>
      buildBranchOption(branch))

  const buildBranchOption = (branch) => {
    const name = get(branch, 'name')
    const hash = get(branch, 'commit.hash')
    const label = `${slice(hash, 0, 6).join('')}: ${name}`
    return {
      ...branch,
      label,
      value: hash,
      branch: name,
    }
  }

  const onSubmit = (data) => {
    const getDependecyByLabel = (label) => {
      const [dependency] = dependencies.filter(dependence => dependence.label === label)

      return dependency.value
    }

    const newDeploySettings = {
      ...deploySettings,
      default_branch: data.default_branch.name,
      deployments_keep: data.deployments_keep,
      install_dependencies_dev: getDependecyByLabel('Develop'),
      install_dependencies_prod: getDependecyByLabel('Production'),
      build_command: data.build_command,
      init_command: data.init_command,
      listening_address: data.listening_address,
    }

    const newApplication = {
      ...openedApplication,
      deployment_settings: [newDeploySettings]
    }

    updateApplication(newApplication)
    setIsUpdatingApp(true)
  }

  const onCancel = (event) => {
    event.preventDefault()
    navigate(`/projects/${openedProject.data?.id}/applications/${openedApplication.data.id}/`)
  }

  useEffect(() => {
    openedApplication?.source_provider?.id &&
      fetchRepository({
        providerId: openedApplication.source_provider.id,
        repositoryOwner: openedApplication.repository_owner,
        repositoryName: openedApplication.repository_name,
      })

    if (openedApplication && openedApplication?.deployment_settings?.length > 0) {
      setDeploySettings(openedApplication.deployment_settings[0])
    }
  }, [openedApplication])

  useEffect(() => {
    return () => {
      fetchApplications()
    }
  }, [])

  useEffect(() => {
    if (openedRepository?.data?.branches) {
      setBranchesOptions(parseBranchesToOptions(openedRepository?.data.branches))
    }
  }, [openedRepository?.data])

  useEffect(() => {
    if (isUpdatingApp && !applications.loading && applications.success) {
      setIsUpdatingApp(false)

      navigate(`/projects/${openedProject.data?.id}/applications/${openedApplication.data.id}/`)
    }
  }, [isUpdatingApp, applications])

  useEffect(() => {
    if (deploySettings) {
      const {
        default_branch,
        deployments_keep,
        install_dependencies_dev: installDepDev,
        install_dependencies_prod: installDepProd,
        build_command,
        init_command,
        listening_address,
      } = deploySettings

      setDependencies([
        {
          label: 'Develop',
          value: installDepDev,
        },
        {
          label: 'Production',
          value: installDepProd,
        },
      ])

      setValue(
        [
          {
            default_branch: {
              label: default_branch,
              value: default_branch,
              name: default_branch
            },
          },
          { build_command },
          { init_command },
          { listening_address },
          { deployments_keep },
        ]
      )
    }
  }, [deploySettings])

  return (
    <>
      <FormLayout>
        <form onSubmit={handleSubmit(onSubmit)} >
          <Header>
            Deployment settings
          </Header>
          <SubText>
            You will edit the deployment settings.
          </SubText>

          <Controller
            label='Default Brach'
            as={<Select />}
            name='default_branch'
            control={control}
            options={branchesOptions}
            defaultValue={null}
            error={errors?.default_branch}
            rules={{ required: true }}
          />

          <Controller
            as={<NumberSelect />}
            name='deployments_keep'
            label='Deployments to keep'
            defaultValue={1}
            control={control}
            min={1}
            max={99}
            typing={false}
            error={errors?.deployments_keep}
            rules={{ required: true }}
          />

          <MultiSelect
            label='Install dependencies'
            value={dependencies}
            onChange={selection => setDependencies(selection)}
          />

          <Label value='Build command' />
          <Input
            name='build_command'
            type='text'
            variant='outlined'
            placeholder='npm run production'
            error={errors?.build_command}
            inputref={register()}
          />

          <Label value='Init command' />
          <Input
            name='init_command'
            type='text'
            variant='outlined'
            placeholder='php artisan serve'
            error={errors?.init_command}
            inputref={register()}
          />

          <Label value='Listening address' />
          <Input
            name='listening_address'
            type='text'
            variant='outlined'
            placeholder='http://localhost:32589'
            error={errors?.listening_address}
            inputref={register()}

          />

          <ControlContainer>
            <Button type='button' onClick={(event) => onCancel(event)}>
              CANCEL
            </Button>
            <Button type='submit' >
              CONFIRM
            </Button>
          </ControlContainer>

        </form>
      </FormLayout >
    </>
  )
}

export default EditAppDeploymentForm
