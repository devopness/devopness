import React, { useEffect, useMemo, useState } from 'react'
import type { SdkModels } from '@devopness/sdk-js'
import { Button, getFont, RadioSelectCards } from '@devopness/ui-react'
import { useStaticApplications } from '@hooks/static'
import { useFormContext } from 'react-hook-form'
import { Label, Text } from 'src/components/Forms'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'
import iconLoader from 'src/helpers/iconLoader'
import { getColor } from 'src/helpers/theme'
import { useFormValues } from 'src/hooks/useFormValues'
import { isDefined } from 'src/utils/type-guards'
import styled from 'styled-components'

import type { BuildAndDeployFormData } from './BuildAndDeployStep'

type StackStepFormData = {
  stack_selection: string
}

type StackSelectionCard = NonNullable<
  React.ComponentPropsWithoutRef<typeof RadioSelectCards>['data']
>[number]

interface StackStepPageProps {
  application: SdkModels.Application | undefined
}

const StackTypographyScope = styled.div`
  font-family: ${getFont('roboto')};
`

function buildStackSelectionValue(languageName: string, frameworkName: string) {
  return `${languageName}:${frameworkName}`
}

function getStackIconName(languageName: string, frameworkName: string) {
  if (frameworkName === 'none') return languageName

  return `${languageName}-${frameworkName}`
}

function buildStackSelectionOptions(
  languageRuntimes: NonNullable<
    NonNullable<
      ReturnType<typeof useStaticApplications>['data']
    >['language_runtimes']
  >,
  selectedStackSelection: string | undefined,
  isStackSelectionReadOnly: boolean
): NonNullable<
  React.ComponentPropsWithoutRef<typeof RadioSelectCards>['groups']
> {
  return [...languageRuntimes]
    .sort((left, right) => left.frameworks.length - right.frameworks.length)
    .map((languageRuntime) => {
      const cards = languageRuntime.frameworks.map((framework) => {
        const selectionValue = buildStackSelectionValue(
          languageRuntime.name,
          framework.name
        )
        const label =
          framework.name === 'none'
            ? languageRuntime.name_human_readable
            : framework.name_human_readable

        return {
          value: selectionValue,
          label,
          icon: getStackIconName(languageRuntime.name, framework.name),
          checked: selectedStackSelection === selectionValue,
          disabled: isStackSelectionReadOnly,
        }
      })

      return cards.length === 1
        ? {
            data: cards,
          }
        : {
            label: languageRuntime.name_human_readable,
            data: cards,
          }
    })
}

function buildSelectedStackSelectionCard(
  selectedStackSelection: string | undefined,
  groups: NonNullable<
    React.ComponentPropsWithoutRef<typeof RadioSelectCards>['groups']
  >
): StackSelectionCard | undefined {
  const selectedStack = groups
    .flatMap(({ data }) => data)
    .find(({ value }) => value === selectedStackSelection)

  if (!isDefined(selectedStackSelection) || !isDefined(selectedStack)) {
    return undefined
  }

  return {
    value: selectedStackSelection,
    label: selectedStack.label,
    icon: selectedStack.icon,
    checked: true,
    disabled: true,
  }
}

type StackSelectionReadonlyProps = {
  card: StackSelectionCard
  error?: React.ComponentPropsWithoutRef<typeof RadioSelectCards>['error']
  onEdit: () => void
}

function StackSelectionReadonly({
  card,
  error,
  onEdit,
}: StackSelectionReadonlyProps) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: '0.5rem',
      }}
    >
      <StackTypographyScope style={{ flex: 1 }}>
        <RadioSelectCards
          name="stack_selection"
          data={[card]}
          density="compact"
          showSelectionIndicator={false}
          error={error}
          inputProps={{
            disabled: true,
          }}
          style={{
            width: '100%',
          }}
        />
      </StackTypographyScope>
      <Button
        type="button"
        buttonType="outlinedAuxiliary"
        aria-label="Edit stack selection"
        style={{
          borderColor: getColor('slate.300'),
          backgroundColor: getColor('gray.200'),
        }}
        onClick={onEdit}
      >
        {iconLoader('edit', 18, getColor('slate.400'))}
      </Button>
    </div>
  )
}

function StackStep({ application }: StackStepPageProps) {
  const { data: staticApplications } = useStaticApplications()
  const [isStackSelectionEditable, setIsStackSelectionEditable] = useState(
    !isDefined(application)
  )
  const { stack_selection: stackSelectionSelected } =
    useFormValues<StackStepFormData>()
  const { formState, register, setValue, clearErrors } = useFormContext<
    StackStepFormData &
      Pick<
        BuildAndDeployFormData,
        | 'build_command'
        | 'engine_version'
        | 'install_dependencies_command'
        | 'root_directory'
      >
  >()
  const isStackSelectionReadOnly =
    isDefined(application) && !isStackSelectionEditable

  const selectedStackSelection = useMemo(() => {
    if (isDefined(stackSelectionSelected)) {
      return stackSelectionSelected
    }

    return isDefined(application)
      ? buildStackSelectionValue(
          application.programming_language,
          application.framework
        )
      : undefined
  }, [application, stackSelectionSelected])

  const stackSelectionOptions = useMemo(() => {
    if (!staticApplications?.language_runtimes) {
      return []
    }

    return buildStackSelectionOptions(
      staticApplications.language_runtimes,
      selectedStackSelection,
      isStackSelectionReadOnly
    )
  }, [selectedStackSelection, staticApplications, isStackSelectionReadOnly])

  const selectedStackSelectionCard = useMemo(() => {
    return buildSelectedStackSelectionCard(
      selectedStackSelection,
      stackSelectionOptions
    )
  }, [selectedStackSelection, stackSelectionOptions])

  useEffect(() => {
    if (!isDefined(application) || !staticApplications?.language_runtimes)
      return

    const languageRuntime = staticApplications.language_runtimes.find(
      (lang) => lang?.name === application.programming_language
    )

    if (!languageRuntime) return

    setValue(
      'stack_selection',
      buildStackSelectionValue(
        application.programming_language,
        application.framework
      )
    )

    if (!application.engine_version) return

    const engineVersion = languageRuntime.engine_versions.find(
      (item) => item?.version === application.engine_version
    )

    if (!engineVersion) return

    setValue('engine_version', {
      label: engineVersion.version,
      value: engineVersion.version,
    })
  }, [application, staticApplications, setValue])

  useEffect(() => {
    if (!isDefined(application)) return

    setIsStackSelectionEditable(false)
  }, [application])

  const resetBuildFields = () => {
    setValue('engine_version', null)
    clearErrors('engine_version')

    setValue('root_directory', '')
    clearErrors('root_directory')

    setValue('install_dependencies_command', '')
    clearErrors('install_dependencies_command')

    setValue('build_command', '')
    clearErrors('build_command')
  }

  const handleStackSelectionChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    if (isStackSelectionReadOnly) return

    setValue('stack_selection', event.target.value)
    clearErrors('stack_selection')

    resetBuildFields()
  }

  return (
    <>
      <Text
        title={`Select your ${label.application} stack`}
        subTitle={`
          Select the stack used in your ${label.application} source code.
          The selected framework determines the build and deploy settings
          Devopness prepares automatically, including dependency installation
          and generated configuration files.
        `}
      />

      <Label
        key="programming_language_label"
        value="Stack"
        helpValue={`
          The tech stack (programming language runtime engine) needed to
          build and run your ${label.application}. If your Application does
          not require any building and consists only of static files (like a
          simple HTML site), choose HTML (static). For all other Applications
          that need to install dependencies, compile or build during
          deployment, select the appropriate stack.
        `}
      />

      <input
        name="stack_selection"
        ref={register({
          required: 'Select a stack.',
        })}
        type="hidden"
      />
      {isStackSelectionReadOnly && isDefined(selectedStackSelectionCard) ? (
        <StackSelectionReadonly
          card={selectedStackSelectionCard}
          error={formState.errors?.stack_selection}
          onEdit={() => {
            setIsStackSelectionEditable(true)
          }}
        />
      ) : (
        <StackTypographyScope>
          <RadioSelectCards
            name="stack_selection"
            groups={stackSelectionOptions}
            density="compact"
            showSelectionIndicator={false}
            error={formState.errors?.stack_selection}
            inputProps={{
              disabled: isStackSelectionReadOnly,
              onChange: handleStackSelectionChange,
            }}
            style={{
              width: '100%',
            }}
          />
        </StackTypographyScope>
      )}
    </>
  )
}

export { StackStep }
export type { StackStepFormData }
