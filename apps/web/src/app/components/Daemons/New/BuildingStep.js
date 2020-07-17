import React, { useEffect } from 'react'
import PropTypes from 'prop-types'
import { Controller } from 'react-hook-form'

import {
  Input,
  Select,
  Text,
  Label
} from '../../../../components/Forms'

import {
  Row,
  RowItem
} from './styled'

const BuildingStep = ({ useFormContext, userOptions }) => {
  const {
    setValue,
    register,
    control,
    errors,
  } = useFormContext()

  useEffect(() => {
    if (userOptions && userOptions.length > 0) {
      setValue('run_as_user', userOptions[0])
    }
  }, [userOptions])

  return (<>
    <Text
      title='Keep your product running by instantly resuming downed processes'
      subTitle={`
        A Daemon provides continuous support to product functioning,
        keeping the number of indicated instances operating by executing
        them according to the applied definitions and looking to reduce
        downtime, in case a process goes down for some reason.
      `}
    />

    <Label value='Name' />
    <Input
      type='text'
      key='name'
      name='name'
      placeholder='Name your daemon'

      variant='outlined'
      error={errors?.name}
      inputref={register({ required: true })}
    />

    <Label
      value='Command'
      help
      helpValue={`The command-line usually used to run the process`}
    />
    <Input
      type='text'
      key='command'
      name='command'
      placeholder='php artisan horizon'

      variant='outlined'
      error={errors?.command}
      inputref={register({ required: true })}
    />

    <Label
      value='Working Directory'
      help
      helpValue={`The directory where the user need to be to run the command`}
    />
    <Input
      type='text'
      key='working_directory'
      name='working_directory'
      placeholder='/app'

      variant='outlined'
      error={errors?.working_directory}
      inputref={register({ required: true })}
    />
    <Row>
      <RowItem>
        {
          userOptions && (<>
            <Label
              value='Run as'
              help
              helpValue={`
                We recommend running your Daemons
                under a system user account that has
                only the required privileges.
                Using root for a Daemon should be very
                rare and avoided whenever possible.
              `}
            />
            <Controller
              as={<Select />}
              key='run_as_user'
              name='run_as_user'
              options={userOptions}
              placeholder='Select a user'

              error={errors?.run_as_user}
              rules={{ required: true }}
              control={control}
            />
          </>)
        }
      </RowItem>
      <RowItem>
        <Label
          value='Process to keep'
          help
          helpValue={`The minimum number required process you need to maintain running`}
        />
        <Input
          type='number'
          key='process_count'
          name='process_count'
          min={1}
          max={99}
          defaultValue={1}
          variant='outlined'
          error={errors?.process_count}
          inputref={register({ required: true })}
        />
      </RowItem>
    </Row>
  </>)
}

BuildingStep.propTypes = {
  useFormContext: PropTypes.any,
  userOptions: PropTypes.array,
}

export default BuildingStep
