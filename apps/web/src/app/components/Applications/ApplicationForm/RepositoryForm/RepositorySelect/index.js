import React, { useEffect } from 'react'
import { Controller } from 'react-hook-form'
import PropTypes from 'prop-types'

import Select from 'app/components/core/SelectHook'
import { useRepositories } from 'app/redux/repositories'
import { useProviders } from 'app/redux/providers'

const RepositorySelect = ({ control, watchRepository, errors, setValue, repositoryApp }) => {
  const {
    repositories,
    openedRepository,
    selectRepository,
    resetOpenedRepository
  } = useRepositories()
  const { openedProvider } = useProviders()

  const repositoriesOptions = repositories?.data?.map((repository) => ({
    value: repository,
    label: repository.full_name
  }))

  const onRepositoryChange = (newRepository) => {
    selectRepository(newRepository?.full_name)
  }

  useEffect(() => {
    resetOpenedRepository()
  }, [openedProvider])

  useEffect(() => {
    if (watchRepository?.value?.full_name !== openedRepository?.data?.full_name) {
      if (!watchRepository?.value && openedRepository?.data) {
        setValue([{ repository: { value: openedRepository?.data, label: openedRepository?.data.full_name } }])
      }

      if (watchRepository?.value) {
        onRepositoryChange(watchRepository?.value)
      }
    }
  }, [watchRepository, openedRepository?.data])

  useEffect(() => {
    if (repositoryApp) {
      const repositoriesOptions = repositories?.data
        .filter((repository) => (repository.full_name === repositoryApp))
        .map((repository) => ({
          value: repository,
          label: repository.full_name
        }))

      setValue([{ repository: repositoriesOptions }])
    }
  }, [repositoryApp])

  return (
    <Controller
      as={<Select />}
      label='Repository'
      placeholder='Select your repository'
      name='repository'
      control={control}
      options={repositoriesOptions}
      defaultValue={null}
      error={errors?.repository}
      rules={{ required: true }}
    />
  )
}
RepositorySelect.propTypes = {
  errors: PropTypes.object,
  setValue: PropTypes.func,
  control: PropTypes.object,
  watchRepository: PropTypes.object,
  repositoryApp: PropTypes.any
}

export default RepositorySelect
