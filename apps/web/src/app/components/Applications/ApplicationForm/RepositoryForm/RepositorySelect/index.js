import React, { useEffect } from 'react'
import { Controller } from 'react-hook-form'
import PropTypes from 'prop-types'

import Select from 'app/components/core/SelectHook'
import { useRepositories } from 'app/redux/repositories'
// import { useApplications } from 'app/redux/applications'

const RepositorySelect = ({ control, watchRepository, errors, setValue }) => {
  // const { openedApplication } = useApplications()
  const { repositories, openedRepository, selectRepository } = useRepositories()
  const repositoriesOptions = repositories?.data?.map((repository) => ({ value: repository, label: repository.name }))

  const onRepositoryChange = (newRepository) => selectRepository(newRepository?.name) // DEV Cause unwanted re-render

  useEffect(() => {
    if (watchRepository?.value?.name !== openedRepository?.data?.name) {
      if (
        !watchRepository?.value &&
        openedRepository?.data
      ) {
        setValue([{ repository: { value: openedRepository?.data, label: openedRepository?.data.name } }])
      }

      if (watchRepository?.value) {
        onRepositoryChange(watchRepository?.value)
      }
    }
  }, [watchRepository, openedRepository?.data])

  return (
    <Controller
      as={<Select />}
      label='Repository'
      placeholder='Select your repository'
      name='repository'
      control={control}
      options={repositoriesOptions}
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
}

export default RepositorySelect
