import React from 'react'
import { Controller, useFormContext } from 'react-hook-form'

import { Row, RowItem } from './styled'
import { Text, Label, Input, Select } from 'src/components/Forms'
import type { OptionProps } from 'src/components/Forms'
import type { useDaemon } from 'src/services/hooks/daemon'
import type { useProject } from 'src/services/hooks/project'
import { isDefined } from 'src/utils/type-guards'

type ConfigurationStepFormData = {
  name: string
  command: string
  process_count: number
  run_as_user: OptionProps<string>
  working_directory: string
}

type BuildingStepProps = {
  daemon: ReturnType<typeof useDaemon>['data']
  project: ReturnType<typeof useProject>['data']
}

const MIN_PROCESS_COUNT = 1
const MAX_PROCESS_COUNT = 99

function ConfigurationStep({ daemon, project }: BuildingStepProps) {
  const { register, formState, control } =
    useFormContext<ConfigurationStepFormData>()

  const userOptions = /**
   * Overriding `os_users` type because API-docs declares this field as OsUsers array,
   * but SDK-JS declares as a generic object array.
   *
   * Remove this type override after SDK-JS updates type of ProjectRelation.os_users
   *
   * @see {@link https://api-docs.devopness.com/#tag/Daemons/operation/getDaemon | getDaemon}
   * @see {@link https://github.com/devopness/devopness/blob/3257aca31f909fbbb3bf908c0423b627c54bf95e/packages/sdks/javascript/src/api/generated/models/project-relation.ts#L52 }
   * @see {@link https://devopness.atlassian.net/browse/DVN-15041 | DVN-15041 }
   */
  (
    (daemon?.project ?? project)?.os_users as { name: string }[] | undefined
  )?.map(({ name: osUserName }) => ({
    label: osUserName,
    value: osUserName,
  }))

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
        defaultValue={daemon?.name}
      />

      <Label
        value="Command"
        helpValue="The command-line usually used to run the process"
      />
      <Input
        type="text"
        key="command"
        name="command"
        placeholder="php artisan horizon"
        error={formState.errors?.command}
        inputref={register({ required: true })}
        defaultValue={daemon?.command}
      />

      <Label
        value="Working Directory"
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
          <Label
            value="Run as"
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
                options={userOptions ?? []}
                isDisabled={!isDefined(userOptions)}
                error={formState.errors?.run_as_user}
                {...controllerProps}
              />
            )}
            key="run_as_user"
            name="run_as_user"
            placeholder="Select a user"
            rules={{ required: true }}
            defaultValue={userOptions?.at(0) ?? null}
          />
        </RowItem>
        <RowItem>
          <Label
            value="Processes"
            helpValue="Number of instances of this program/command that should be kept running."
          />
          <Input
            type="number"
            key="process_count"
            name="process_count"
            min={MIN_PROCESS_COUNT}
            max={MAX_PROCESS_COUNT}
            defaultValue={daemon?.process_count ?? MIN_PROCESS_COUNT}
            error={formState.errors?.process_count}
            inputref={register({
              max: {
                value: MAX_PROCESS_COUNT,
                message: `The maximum process number is ${MAX_PROCESS_COUNT}`,
              },
              required: true,
            })}
          />
        </RowItem>
      </Row>
    </>
  )
}

export type { ConfigurationStepFormData }
export { ConfigurationStep }
