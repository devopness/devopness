import React from 'react'
import PropTypes from 'prop-types'
import { Controller } from 'react-hook-form'

import {
  Input,
  Select,
  Text
} from '../../../../components/Forms'

const FirstStep = ({
  fieldsData,
  handleChange,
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

  return (<>
    <Text
      title='Schedule Tasks to automate your routine'
      subTitle='A cron job is a task scheduled to run automatically at a specified frequency. You can set the interval and under which user account a command will be executed.'
    />

    <Input
      name='command'
      type='text'
      label='Command'
      variant='outlined'
      placeholder='echo devopness rocks!'
      defaultValue={fieldsData.command}
      onChange={handleChange('command')}
      error={errors?.command}
      inputref={register({ required: true })}
    />

    {
      userOptions &&
      <Controller
        as={<Select />}
        name='run_as_user'
        label='User'
        options={userOptions}
        onChange={handleChange('run_as_user', 'select')}
        defaultValue={fieldsData.run_as_user}
        error={errors?.run_as_user}
        rules={{ required: true }}
        control={control}
      />
    }

    <Controller
      as={<Select options={frequencyOptions} />}
      name='pattern'
      label='Frequency'
      onChange={handleChange('pattern', 'select')}
      defaultValue={fieldsData.pattern}
      error={errors?.pattern}
      rules={{ required: true }}
      control={control}
    />
  </>)
}

FirstStep.propTypes = {
  fieldsData: PropTypes.any,
  handleChange: PropTypes.any,
  register: PropTypes.any,
  control: PropTypes.any,
  errors: PropTypes.any,
  userOptions: PropTypes.any,
}

export default FirstStep
