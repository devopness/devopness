import React, { useState, useEffect } from 'react'
import { navigate } from '@reach/router'

import get from 'lodash/get'
import slice from 'lodash/slice'

import { useApplications } from 'app/redux/applications'
import { useProjects } from 'app/redux/projects'
import { useRepositories } from 'app/redux/repositories'

import { withFormik } from 'formik'

import FormLayout from 'app/components/core/FormLayout'
import Input from 'app/components/core/Input'
import Select from 'app/components/core/Select'
import NumberSelect from 'app/components/core/NumberSelect'
import MultiSelect from 'app/components/core/MultiSelect'

import { useWrappers } from 'app/helpers/redux'

import {
  propsToValues,
  // hasError,
  // isSubmitDisabled,
} from 'app/helpers/forms'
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
  const { fetchRepository, openedRepository } = useRepositories()
  const { fetchApplications, openedApplication, upsertApplication, applications } = useApplications()
  const { openedProject } = useProjects()

  const [dependencies, setDependencies] = useState(dependenciesOptions)
  const [deploySettings, setDeploySettings] = useState()
  const [isUpdatingApp, setIsUpdatingApp] = useState(false)
  const [branchesOptions, setBranchesOptions] = useState([])
  const [deploymentsKeep, setDeploymentsKeep] = useState(0)
  const [buildCommand, setBuildCommand] = useState(null)
  const [defaultBranch, setDefaultBranch] = useState(null)
  const [initCommand, setInitCommand] = useState(null)
  const [address, setAddress] = useState(null)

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

  const onSubmit = (event) => {
    event.preventDefault()
    const getDependecyByLabel = (label) => {
      const [dependency] = dependencies.filter((dep) =>
        dep.label === label
      )
      const { value } = dependency
      return (value)
    }

    const newDeploySettings = {
      ...deploySettings,
      default_branch: defaultBranch.name,
      deployments_keep: deploymentsKeep,
      install_dependencies_dev: getDependecyByLabel('Develop'),
      install_dependencies_prod: getDependecyByLabel('Production'),
      build_command: buildCommand,
      init_command: initCommand,
      listening_address: address,
    }

    const newApplication = {
      ...openedApplication,
      deployment_settings: [newDeploySettings]
    }
    upsertApplication(newApplication)
    setIsUpdatingApp(true)
  }

  const onCancel = () => {
    event.preventDefault()
    navigate(`/projects/${openedProject.id}/applications/${openedApplication.id}/`)
  }

  const hasErrorTest = () => true

  useEffect(() => {
    openedApplication &&
      openedApplication.repository &&
      openedApplication.source_provider &&
      openedApplication.source_provider.provider &&
      fetchRepository({
        providerName: openedApplication.source_provider.provider,
        repositoryInfo: openedApplication.repository,
      })

    openedApplication &&
      openedApplication.deployment_settings &&
      openedApplication.deployment_settings.length > 0 &&
      setDeploySettings(openedApplication.deployment_settings[0])
  }, [openedApplication])

  useEffect(() => {
    return () => {
      fetchApplications()
    }
  }, [])
  useEffect(() => {
    openedRepository &&
      openedRepository.branches &&
      setBranchesOptions(parseBranchesToOptions(openedRepository.branches))
  }, [openedRepository])

  useEffect(() => {
    if (isUpdatingApp &&
      !applications.loading &&
      applications.success) {
      setIsUpdatingApp(false)

      navigate(`/projects/${openedProject.id}/applications/${openedApplication.id}/`)
    }
  }, [isUpdatingApp, applications])

  useEffect(() => {
    if (deploySettings) {
      const {
        default_branch: defaultBranch,
        deployments_keep: deploymentsKeep,
        install_dependencies_dev: installDepDev,
        install_dependencies_prod: installDepProd,
        build_command: buildCommand,
        init_command: initCommand,
        listening_address: listeningAddress,
      } = deploySettings

      setDeploymentsKeep(deploymentsKeep)
      setBuildCommand(buildCommand)
      setInitCommand(initCommand)
      setDefaultBranch({ label: defaultBranch, value: defaultBranch, name: defaultBranch })
      setAddress(listeningAddress)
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
    }
  }, [deploySettings])

  return (

    <FormLayout>
      <form>
        <Header>
          Deployment settings
        </Header>
        <SubText>
          You will edit the deployment settings.
        </SubText>

        <Select
          label='Default Brach'
          value={defaultBranch}
          onChange={user => setDefaultBranch(user)}
          options={branchesOptions}
        />

        <NumberSelect
          label='Deployments to keep'
          value={deploymentsKeep}
          onChange={setDeploymentsKeep}
          min={0}
          max={99}
          typing={false}
          hasError={hasErrorTest()}
        />

        <MultiSelect
          label='Install dependencies'
          value={dependencies}
          onChange={selection => setDependencies(selection)}
        />

        <Input
          label='Build command'
          type='text'
          variant='outlined'
          name='command'
          value={buildCommand}
          onChange={event => setBuildCommand(event.target.value)}
          placeholder='npm run production'
        />

        <Input
          label='Init command'
          type='text'
          variant='outlined'
          name='command'
          value={initCommand}
          onChange={event => setInitCommand(event.target.value)}
          placeholder='php artisan serve'
        />

        <Input
          label='Listening address'
          type='text'
          variant='outlined'
          name='command'
          value={address}
          onChange={event => setAddress(event.target.value)}
          placeholder='http://localhost:32589'
        />

        <ControlContainer>

          <Button onClick={onCancel}>
            CANCEL
          </Button>

          <Button onClick={onSubmit} >
            CONFIRM
          </Button>

        </ControlContainer>

      </form>
    </FormLayout >

  )
}

const mapPropsToValues = propsToValues
  .fromInitialState({
    directory: '',
    command: '',
    name: '',
  })

export default useWrappers(
  withFormik({
    enableReinitialize: true,
    mapPropsToValues,
  }),
)(EditAppDeploymentForm)
