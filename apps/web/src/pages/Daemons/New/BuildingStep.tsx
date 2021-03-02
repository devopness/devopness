import React, { useEffect } from 'react'
import { Controller } from 'react-hook-form'

import {
  Input,
  Select,
  Text,
  Label
} from '../../../components/Forms'

import {
  Row,
  RowItem
} from '../styled'

type SelectOption = {
  label: string;
  value: any;
}

type BuildingStepProps = {
  useFormContext: any;
  userOptions: SelectOption[];
}

const BuildingStep = (props: BuildingStepProps) => {
  const {
    setValue,
    register,
    control,
    errors,
  } = props.useFormContext()

  const handleSetOptionDefault = (field: string, option: Record<string, any>) => {
    setValue(field, option)
  }

  useEffect(() => {
    const [firstOption] = props.userOptions
    if (firstOption) {
      handleSetOptionDefault('run_as_user', firstOption)
    }
  }, [props.userOptions])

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
      error={errors?.name}
      inputref={register({ required: true })}
    />

    <Label
      value='Command'
      help
      helpValue='The command-line usually used to run the process'
    />
    <Input
      type='text'
      key='command'
      name='command'
      placeholder='php artisan horizon'
      error={errors?.command}
      inputref={register({ required: true })}
    />

    <Label
      value='Working Directory'
      help
      helpValue='The directory where the user need to be to run the command'
    />
    <Input
      type='text'
      key='working_directory'
      name='working_directory'
      placeholder='/app'
      error={errors?.working_directory}
      inputref={register({ required: true })}
    />
    <Row>
      <RowItem>
        {
          props.userOptions && (<>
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
              options={props.userOptions}
              placeholder='Select a user'
              defaultValue={null}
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
          helpValue='The minimum number required process you need to maintain running'
        />
        <Input
          type='number'
          key='process_count'
          name='process_count'
          min={1}
          max={99}
          defaultValue='1'
          error={errors?.process_count}
          inputref={register({
            max: {
              value: 99, message: 'The maximum process number is 99!'
            }
          })}
        />
      </RowItem>
    </Row>
  </>)
}

export default BuildingStep
