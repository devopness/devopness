import React, { useEffect, useMemo, useState } from 'react'
import type { SdkModels } from '@devopness/sdk-js'
import { Button, RadioSelectCards, FormText } from '@devopness/ui-react'
import { useFormContext } from 'react-hook-form-v7'
import iconLoader from 'src/helpers/iconLoader'
import { getColor } from 'src/helpers/theme'
import { useFormValuesV7 } from 'src/hooks/useFormValuesV7'
import { useStaticApplications } from '@hooks/static'
import { isDefined } from 'src/utils/type-guards'
import styled from 'styled-components'

type StackStepFormData = {
  stack_selection: string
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
 * Clamp long stack descriptions so the gallery stays compact and readable.
 */
function getTemplateCardDescription(description: string | undefined) {
  if (!isDefined(description) || description.length === 0) return undefined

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
 * Resolve the selected stack token back into the card metadata used in edit
 * mode.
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
 * Render only the stack gallery, leaving source selection to the first add
 * step and the repository fields to the source step.
 */
function StackStep({ application }: StackStepPageProps) {
  const isEdit = isDefined(application)
  const { data: staticApplications, isLoading } = useStaticApplications()
  const [isStackSelectionEditable, setIsStackSelectionEditable] =
    useState(!isEdit)
  const { stack_selection: stackSelectionSelected } =
    useFormValuesV7<StackStepFormData>()
  const { formState, register, setValue, clearErrors } =
    useFormContext<StackStepFormData>()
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

  useEffect(() => {
    register('stack_selection', {
      required: true,
    })
  }, [register])

  useEffect(() => {
    if (!isEdit) return

    setIsStackSelectionEditable(false)
  }, [isEdit])

  useEffect(() => {
    if (!isEdit || !isDefined(selectedStackSelection)) return

    setValue('stack_selection', selectedStackSelection)
    clearErrors('stack_selection')
  }, [clearErrors, isEdit, selectedStackSelection, setValue])

  const handleStackSelectionChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    if (isStackSelectionReadOnly) return

    setValue('stack_selection', event.target.value)
    clearErrors('stack_selection')
  }

  return (
    <>
      <FormText
        title={`Select your Application stack`}
        subTitle="Select the stack used in your Application source code. Devopness will automatically configure the build Servers for you to make sure the required stack is available."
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
          isLoading={isLoading}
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
  )
}

export { StackStep }
export type { StackStepFormData }
