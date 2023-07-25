import React, { useState, useEffect } from 'react'
import { Controller, useFormContext } from 'react-hook-form'

import type { SdkModels } from '@devopness/sdk-js'

import { Row, RowItem } from './styled'
import { useDaemons } from 'src/app/redux/daemons'
import { useProjects } from 'src/app/redux/projects'
import { Text, Label, Input, Select } from 'src/components/Forms'

export interface SelectOption {
  label: string
  value: string
}

const BuildingStep = () => {
  const [
    userOptions,
    setUserOptions,
  ] = useState<SelectOption[]>([])

  const { openedProject } = useProjects()
  const { openedDaemon } = useDaemons()

  const { setValue, register, formState, control } = useFormContext()

  const handleSetProjectUserOptions = () => {
    const project = openedProject.data

    if (Array.isArray(project.os_users)) {
      const projectUserOptions = project.os_users.map(
        (projectUser: Record<string, any>) => ({
          label: projectUser.name,
          value: projectUser.name,
        })
      )

      setUserOptions(projectUserOptions)
    }
  }

  const handleSetDefaultValues = (daemon: SdkModels.Daemon) => {
    setValue('name', daemon.name)
    setValue('command', daemon.command)
    setValue('working_directory', daemon.working_directory)
    setValue('run_as_user', {
      label: daemon.run_as_user,
      value: daemon.run_as_user,
    })
    setValue('process_count', daemon.process_count)
  }

  useEffect(() => {
    if (openedProject.data !== null) {
      handleSetProjectUserOptions()
    }
  }, [
    openedProject.data,
  ])

  useEffect(() => {
    if (openedDaemon.data !== null) {
      handleSetDefaultValues(openedDaemon.data)
    }
  }, [
    openedDaemon.data,
  ])

  return (
    <>
      <Text
        title="Keep programs/commands alive and restarting automatically when needed."
        subTitle="
        A daemon is used to keep a program alive, always running with the number of configured processes.
        A daemon run as a background process and can restart the program when it fails or its code/command
        line is modified.
        "
      />

      <Label value="Name" />
      <Input
        type="text"
        key="name"
        name="name"
        placeholder="Name your daemon"
        error={formState.errors?.name}
        inputref={register({ required: true })}
      />

      <Label
        value="Command"
        help
        helpValue="The command-line usually used to run the process"
      />
      <Input
        type="text"
        key="command"
        name="command"
        placeholder="php artisan horizon"
        error={formState.errors?.command}
        inputref={register({ required: true })}
      />

      <Label
        value="Working Directory"
        help
        helpValue="The directory where the user need to be to run the command"
      />
      <Input
        type="text"
        key="working_directory"
        name="working_directory"
        placeholder="/app"
        error={formState.errors?.working_directory}
        inputref={register({ required: true })}
      />

      <Row>
        <RowItem>
          {userOptions && (
            <>
              <Label
                value="Run as"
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
                control={control}
                render={({ ref, ...controllerProps }) => (
                  <Select
                    inputref={ref}
                    options={userOptions}
                    error={formState.errors?.run_as_user}
                    {...controllerProps}
                  />
                )}
                key="run_as_user"
                name="run_as_user"
                placeholder="Select a user"
                rules={{ required: true }}
                defaultValue={null}
              />
            </>
          )}
        </RowItem>
        <RowItem>
          <Label
            value="Processes"
            help
            helpValue="Number of instances of this program/command that should be kept running."
          />
          <Input
            type="number"
            key="process_count"
            name="process_count"
            min={1}
            max={99}
            defaultValue="1"
            error={formState.errors?.process_count}
            inputref={register({
              max: {
                value: 99,
                message: 'The maximum process number is 99!',
              },
              required: true,
            })}
          />
        </RowItem>
      </Row>
    </>
  )
}

export default BuildingStep
