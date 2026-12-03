import React, { useEffect, useMemo } from 'react'
import {
  RadioSelectCards,
  FormText,
  type OptionProps,
} from '@devopness/ui-react'
import { useFormContext } from 'react-hook-form-v7'
import { useStaticApplications } from '@hooks/static'
import { useFormValuesV7 } from 'src/hooks/useFormValuesV7'
import { isDefined } from 'src/utils/type-guards'

import type { RepositoryStepFormData } from './RepositoryStep'
import { RepositoryStep } from './RepositoryStep'
import { buildDefaultTemplateInputs, findTemplateById } from './templateInputs'

type ApplicationSetupMode = 'custom' | 'template'

type SourceStepFormData = {
  setup_mode: ApplicationSetupMode
  template_id?: string
  stack_selection?: string
  credential_provider?: OptionProps<string> | null
  credential_id?: OptionProps<number | 'add-credential'> | null
  repository?: OptionProps<string> | null
  name?: string
  template_inputs?: Record<
    string,
    string | number | OptionProps<number | string> | null
  >
}

type TemplateCard = NonNullable<
  React.ComponentPropsWithoutRef<typeof RadioSelectCards>['data']
>[number]

type SourceStepProps = {
  projectId: number
  environmentId: number
  organizationSlug?: string
}

/**
 * Clamp long template descriptions so the gallery remains readable in the
 * source step and on narrow viewports.
 */
function getTemplateCardDescription(description: string | undefined) {
  if (!isDefined(description) || description.length === 0) return undefined

  return (
    <span
      style={{
        display: '-webkit-box',
        WebkitBoxOrient: 'vertical',
        WebkitLineClamp: 2,
        overflow: 'hidden',
        overflowWrap: 'anywhere',
        wordBreak: 'break-word',
      }}
      title={description}
    >
      {description}
    </span>
  )
}

/**
 * Render the first add step: choose between a template path and a custom Git
 * repository path, then reveal the matching fields for that path.
 */
function SourceStep({
  projectId,
  environmentId,
  organizationSlug,
}: SourceStepProps) {
  const { data: staticApplications, isLoading } = useStaticApplications()
  const templates = staticApplications?.templates
  const { formState, register, setValue, clearErrors } = useFormContext<
    SourceStepFormData & RepositoryStepFormData
  >()
  const {
    // Missing form defaults should still render the template-first copy.
    setup_mode: setupMode = 'template',
    template_id: templateId,
  } = useFormValuesV7<SourceStepFormData>()

  const templateCards = useMemo<TemplateCard[]>(
    () =>
      (templates ?? []).map((template) => ({
        value: template.id,
        label: template.title,
        description: getTemplateCardDescription(
          template.description ?? undefined
        ),
        icon: `template-${template.id}`,
        checked: templateId === template.id,
      })),
    [templateId, templates]
  )

  const selectedTemplate = findTemplateById(templates, templateId)
  const isCustomSource = setupMode === 'custom'

  useEffect(() => {
    register('setup_mode', {
      required: true,
    })
    register('template_id', {
      validate: (value) =>
        setupMode !== 'template' || isDefined(value) || 'Select a template.',
    })
  }, [register, setupMode])

  useEffect(() => {
    if (!isDefined(templates) || !isDefined(selectedTemplate)) return

    setValue(
      'template_inputs',
      buildDefaultTemplateInputs(selectedTemplate.manifest)
    )
  }, [selectedTemplate, setValue, templates])

  useEffect(() => {
    if (!isDefined(templates) || setupMode !== 'template') return

    if (templateCards.length !== 1) return
    if (isDefined(templateId)) return

    setValue('template_id', String(templateCards[0].value))
    clearErrors('template_id')
  }, [clearErrors, setupMode, setValue, templateCards, templateId, templates])

  useEffect(() => {
    if (setupMode === 'template') {
      setValue('stack_selection', undefined)
      clearErrors('stack_selection')
    }
  }, [clearErrors, setupMode, setValue])

  useEffect(() => {
    if (!isDefined(selectedTemplate)) return

    setValue('setup_mode', 'template')
  }, [selectedTemplate, setValue])

  const handleSetupModeChange = (nextSetupMode: ApplicationSetupMode) => {
    if (nextSetupMode === setupMode) return

    setValue('setup_mode', nextSetupMode)
    clearErrors('setup_mode')

    if (nextSetupMode === 'template') {
      setValue('stack_selection', undefined)
      clearErrors('stack_selection')
      setValue('credential_provider', null)
      clearErrors('credential_provider')
      setValue('credential_id', null)
      clearErrors('credential_id')
      setValue('repository', null)
      clearErrors('repository')
      setValue('name', '')
      clearErrors('name')
      return
    }

    setValue('template_id', undefined)
    clearErrors('template_id')
    setValue('template_inputs', undefined)
    clearErrors('template_inputs')
  }

  const handleTemplateSelectionChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const templateId = String(event.target.value)
    const selectedTemplate = findTemplateById(templates, templateId)

    setValue('template_id', templateId)
    setValue(
      'template_inputs',
      buildDefaultTemplateInputs(selectedTemplate?.manifest)
    )
    clearErrors('template_id')
  }

  return (
    <>
      <FormText
        title="How do you want to start?"
        subTitle="Start from your own Git repository or pick a curated template."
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
                description: 'Deploy popular apps with opinionated defaults.',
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
            handleSetupModeChange(event.target.value as ApplicationSetupMode),
        }}
        style={{
          width: '100%',
          marginBottom: 32,
        }}
      />

      {isCustomSource ? (
        <RepositoryStep
          application={undefined}
          projectId={projectId}
          environmentId={environmentId}
          organizationSlug={organizationSlug}
        />
      ) : (
        <>
          <FormText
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
      )}
    </>
  )
}

export type { ApplicationSetupMode, SourceStepFormData }
export { SourceStep }
