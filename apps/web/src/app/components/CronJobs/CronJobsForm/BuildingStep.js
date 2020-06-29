import React from 'react'
import PropTypes from 'prop-types'
import { Controller } from 'react-hook-form'

import {
  Input,
  Select,
  Text
} from '../../../../components/Forms'

const BuildingStep = ({
  handleFieldChange,
  fieldsData,
  register,
  control,
  errors,
  userOptions
}) => {
  const frequencyOptions = [
    {
      label: 'Every Minute',
      value: '* * * * *'
    },
    {
      label: 'Hourly',
      value: '0 * * * *'
    },
    {
      label: 'Nightly',
      value: '0 0 * * *'
    },
    {
      label: 'Weekly',
      value: '0 0 * * 0'
    },
    {
      label: 'Monthly',
      value: '0 0 1 * *'
    },
    {
      label: 'Yearly',
      value: '0 0 1 1 *'
    }
  ]

  const handleChange = (fieldName, typeInput) => {
    switch (typeInput) {
      case 'select':
        return (event) => {
          const [selected] = event
          handleFieldChange(fieldName, selected)
          return selected
        }
      default:
        return (event) => {
          const value = event.target.value
          handleFieldChange(fieldName, value)
        }
    }
  }

  return (<>
    <Text
      title='Schedule Tasks to automate your routine'
      subTitle='A cron job is a task scheduled to run automatically at a specified frequency. You can set the interval and under which user account a command will be executed.'
    />

    <Input
      type='text'
      name='name'
      label='Name'
      placeholder='Ex: cron with env'
      defaultValue={fieldsData.name}
      onChange={handleChange('name')}

      variant='outlined'
      error={errors?.name}
      inputref={register({ required: true })}
    />

    <Input
      type='text'
      name='command'
      label='Command'
      placeholder='Ex: echo devopness rocks!'
      defaultValue={fieldsData.command}
      onChange={handleChange('command')}

      variant='outlined'
      error={errors?.command}
      inputref={register({ required: true })}
    />

    {
      userOptions &&
      <Controller
        as={<Select />}
        name='run_as_user'
        label='Run as'
        options={userOptions}
        placeholder='Select a user'
        defaultValue={fieldsData.run_as_user}
        onChange={handleChange('run_as_user', 'select')}

        error={errors?.run_as_user}
        rules={{ required: true }}
        control={control}
      />
    }

    {
      frequencyOptions &&
      <Controller
        as={<Select />}
        name='pattern'
        label='Frequency'
        options={frequencyOptions}
        placeholder='Select a frequency'
        defaultValue={fieldsData.pattern}
        onChange={handleChange('pattern', 'select')}

        error={errors?.pattern}
        rules={{ required: true }}
        control={control}
      />
    }
  </>)
}

BuildingStep.propTypes = {
  fieldsData: PropTypes.any,
  handleFieldChange: PropTypes.any,
  register: PropTypes.any,
  control: PropTypes.any,
  errors: PropTypes.any,
  userOptions: PropTypes.any,
}

export default BuildingStep
