import React, { useEffect, useMemo, useState } from 'react'
import type { SdkModels } from '@devopness/sdk-js'
import { Button, RadioSelectCards } from '@devopness/ui-react'
import { useStaticApplications } from '@hooks/static'
import { useFormContext } from 'react-hook-form'
import { Label, Text } from 'src/components/Forms'
import type { OptionProps } from 'src/components/Forms'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'
import iconLoader from 'src/helpers/iconLoader'
import { getColor } from 'src/helpers/theme'
import { useFormValues } from 'src/hooks/useFormValues'
import { isDefined } from 'src/utils/type-guards'
import styled from 'styled-components'

import type { BuildAndDeployFormData } from './BuildAndDeployStep'
import type { RepositoryStepFormData } from './RepositoryStep'
import { buildDefaultTemplateInputs, findTemplateById } from './templateInputs'

type ApplicationSetupMode = 'custom' | 'template'

type StackStepFormData = {
  setup_mode: ApplicationSetupMode
  stack_selection: string
  template_id?: string
  template_inputs?: Record<
    string,
    string | number | OptionProps<number | string> | null
  >
}

type StackSelectionCard = NonNullable<
  React.ComponentPropsWithoutRef<typeof RadioSelectCards>['data']
>[number]

interface StackStepPageProps {
  application: SdkModels.Application | undefined
}

const ClampedCardDescription = styled.span`
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
  overflow-wrap: anywhere;
  word-break: break-word;
`

/**
 * Clamp long template descriptions so the gallery stays compact and readable.
 */
function getTemplateCardDescription(description: string | undefined) {
  if (!isDefined(description) || description.length === 0) return undefined

  // Clamp to two lines using the card's real width so long catalog copy
  // ellipsizes on desktop rows and on narrow phones without a character cut.
  return (
    <ClampedCardDescription title={description}>
      {description}
    </ClampedCardDescription>
  )
}

/**
 * Encode a language/framework pair into the value stored in the form.
 */
function buildStackSelectionValue(languageName: string, frameworkName: string) {
  return `${languageName}:${frameworkName}`
}

/**
 * Map a language/framework pair to the icon key used by the gallery cards.
 */
function getStackIconName(languageName: string, frameworkName: string) {
  if (frameworkName === 'none') return languageName

  return `${languageName}-${frameworkName}`
}

/**
 * Build the grouped data shape consumed by `RadioSelectCards`.
 */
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
        const frameworkLabel =
          framework.name === 'none'
            ? languageRuntime.name_human_readable
            : framework.name_human_readable

        return {
          value: selectionValue,
          label: frameworkLabel,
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

/**
 * Resolve the selected stack token back into the card metadata used in edit mode.
 */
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

/**
 * Render the readonly stack selection and keep the edit action explicit.
 */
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
      <div style={{ flex: 1 }}>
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
      </div>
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

/**
 * Render the application stack step for add and edit flows.
 */
function StackStep({ application }: StackStepPageProps) {
  const urlSearchParams = new URLSearchParams(window.location.search)
  const templateFromUrl = urlSearchParams.get('template') ?? undefined
  const isEdit = isDefined(application)
  const { data: staticApplications, isLoading } = useStaticApplications()
  const templates = staticApplications?.templates
  const [isStackSelectionEditable, setIsStackSelectionEditable] =
    useState(!isEdit)
  const {
    // The form has no defaultValues. Treat missing setup_mode as template so
    // the first paint matches the product default.
    setup_mode: setupMode = 'template',
    stack_selection: stackSelectionSelected,
    template_id: templateId,
  } = useFormValues<StackStepFormData>()
  const { formState, register, setValue, clearErrors } = useFormContext<
    StackStepFormData &
      RepositoryStepFormData &
      Pick<
        BuildAndDeployFormData,
        | 'build_command'
        | 'engine_version'
        | 'install_dependencies_command'
        | 'root_directory'
      >
  >()
  const showSetupChoice = !isEdit
  const isTemplateGallery = showSetupChoice && setupMode === 'template'
  const isStackSelectionReadOnly = isEdit && !isStackSelectionEditable

  const selectedStackSelection = useMemo(() => {
    if (isDefined(stackSelectionSelected)) {
      return stackSelectionSelected
    }

    return isEdit
      ? buildStackSelectionValue(
          application.programming_language,
          application.framework
        )
      : undefined
  }, [application, isEdit, stackSelectionSelected])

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

  const templateCards = (templates ?? []).map((template) => ({
    value: template.id,
    label: template.title,
    description: getTemplateCardDescription(template.description ?? undefined),
    icon: `template-${template.id}`,
    checked: templateId === template.id,
  }))

  useEffect(() => {
    register('setup_mode', {
      required: showSetupChoice,
    })
    register('template_id', {
      validate: (value) =>
        !isTemplateGallery || isDefined(value) || 'Select a template.',
    })
    register('stack_selection', {
      validate: (value) =>
        isTemplateGallery || isDefined(value) || 'Select a stack.',
    })
  }, [isTemplateGallery, register, showSetupChoice])

  useEffect(() => {
    if (!isDefined(templates) || !isDefined(templateFromUrl) || isEdit) return

    const selectedTemplate = findTemplateById(templates, templateFromUrl)

    // Ignore unknown ?template= ids so a bad deep link does not block picking
    // a template by hand.
    if (!isDefined(selectedTemplate)) return

    setValue('setup_mode', 'template')
    setValue('template_id', selectedTemplate.id)
    setValue(
      'template_inputs',
      buildDefaultTemplateInputs(selectedTemplate.manifest)
    )
    clearErrors('template_id')
  }, [clearErrors, isEdit, setValue, templateFromUrl, templates])

  useEffect(() => {
    if (!isEdit || !staticApplications?.language_runtimes) return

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
  }, [application, isEdit, staticApplications, setValue])

  useEffect(() => {
    if (!isEdit) return

    setIsStackSelectionEditable(false)
  }, [isEdit])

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

  const resetRepositoryFields = () => {
    setValue('credential_provider', null)
    clearErrors('credential_provider')

    setValue('credential_id', null)
    clearErrors('credential_id')

    setValue('repository', null)
    clearErrors('repository')

    setValue('name', '')
    clearErrors('name')
  }

  const resetTemplateFields = () => {
    setValue('template_id', undefined)
    clearErrors('template_id')

    setValue('template_inputs', undefined)
    clearErrors('template_inputs')
  }

  const handleSetupModeChange = (nextSetupMode: ApplicationSetupMode) => {
    if (nextSetupMode === setupMode) return

    setValue('setup_mode', nextSetupMode)
    clearErrors('setup_mode')

    // Clear the gallery that is no longer visible so Next cannot succeed on a
    // leftover stack or template from the other mode.
    if (nextSetupMode === 'template') {
      setValue('stack_selection', undefined)
      clearErrors('stack_selection')
      resetTemplateFields()
      resetRepositoryFields()
      resetBuildFields()
      return
    }

    resetTemplateFields()
    resetRepositoryFields()
    resetBuildFields()
  }

  const handleTemplateSelectionChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const selectedTemplate = findTemplateById(templates, event.target.value)

    setValue('template_id', event.target.value)
    setValue(
      'template_inputs',
      buildDefaultTemplateInputs(selectedTemplate?.manifest)
    )
    clearErrors('template_id')
    setValue('credential_id', null)
    clearErrors('credential_id')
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
      {showSetupChoice && (
        <>
          <Text
            title="How do you want to start?"
            showLine={false}
          />

          <RadioSelectCards
            name="setup_mode"
            groups={[
              {
                data: [
                  {
                    value: 'template',
                    label: 'Self-host an open source app',
                    description:
                      'Deploy popular apps with opinionated defaults.',
                    icon: 'cubes',
                    checked: setupMode === 'template',
                  },
                  {
                    value: 'custom',
                    label: 'From a Git repository',
                    description: 'Deploy your own apps with custom settings.',
                    icon: 'branch',
                    checked: setupMode === 'custom',
                  },
                ],
              },
            ]}
            density="compact"
            showSelectionIndicator={false}
            error={formState.errors?.setup_mode}
            inputProps={{
              onChange: (event) =>
                handleSetupModeChange(
                  event.target.value as ApplicationSetupMode
                ),
            }}
            style={{
              width: '100%',
              marginBottom: 32,
            }}
          />
        </>
      )}

      {isTemplateGallery ? (
        <>
          <Text
            title="Select a template"
            subTitle="You'll fill in a few details on the next step."
            showLine={false}
          />
          <RadioSelectCards
            name="template_id"
            groups={[
              {
                data: templateCards,
              },
            ]}
            density="compact"
            showSelectionIndicator={false}
            isLoading={isLoading}
            error={formState.errors?.template_id}
            inputProps={{
              onChange: handleTemplateSelectionChange,
            }}
            style={{
              width: '100%',
            }}
          />
        </>
      ) : (
        <>
          <Text
            title={`Select your ${label.application} stack`}
            subTitle="Devopness will suggest common settings, including installation and build commands."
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

          {isStackSelectionReadOnly && isDefined(selectedStackSelectionCard) ? (
            <StackSelectionReadonly
              card={selectedStackSelectionCard}
              error={formState.errors?.stack_selection}
              onEdit={() => {
                setIsStackSelectionEditable(true)
              }}
            />
          ) : (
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
          )}
        </>
      )}
    </>
  )
}

export { StackStep }
export type { ApplicationSetupMode, StackStepFormData }
