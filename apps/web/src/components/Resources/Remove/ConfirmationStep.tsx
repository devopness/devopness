import { CheckBox, FlexContainer, Input, Label } from '@devopness/ui-react'
import { Controller, useFormContext } from 'react-hook-form'
import { Text } from 'src/components/Forms'
import ReviewContentComponent from 'src/components/Forms/ReviewBox/ReviewContent'
import { ResourceLinksTable } from 'src/components/ResourcesSummary/linksTable'
import ConditionalComponent from 'src/helpers/ConditionalComponent'
import { getColor } from 'src/helpers/theme'
import type { UseResourceLinksByLinkTypeDataProps } from 'src/services/hooks/resourceLinksByLinkType'
import int from 'src/utils/int'

import { AcknowledgmentText } from './ConfirmationStep.styled'

const resourceNameErrorMsg = 'The typed name must match the resource name'
const resourceNameInputKey = 'resourceName'
const confirmCheckboxInputKey = 'confirmCheckbox'

type ConfirmationStepConfig = {
  promptLabel?: string
  /**
   * Human-readable resource label used in the default prompt.
   * Example: `team`, `project`, `server`.
   *
   * If omitted, `resource.humanReadableType` is used.
   */
  promptResourceLabel?: string
  /**
   * Verb used in title and danger text. Example: `remove`, `delete`, `revoke`.
   */
  confirmationActionVerb?: string
  /**
   * Noun used in the default prompt. Example: `removal`, `deletion`, `revocation`.
   */
  confirmationActionNoun?: string
  /**
   * Action label used in the default confirmation prompt.
   *
   * Use this when only the action verb changes (for example, `deletion`,
   * `revocation`, `rejection`).
   */
  confirmationActionLabel?: string
  /**
   * Optional label for the final confirmation button.
   */
  confirmButtonLabel?: string
  resourceLabel?: string
  confirmationFieldName?: string
  showLinkedResourcesTable?: boolean
  /**
   * Optional custom table to render for linked resources.
   *
   * When provided and `showLinkedResourcesTable` is enabled, this table replaces
   * the default `ResourceLinksTable` used by the remove confirmation flow.
   */
  linkedResourcesTable?: JSX.Element
  customDangerMessage?: string
  /**
   * When true, hides the default confirmation step title.
   * Use this when a form-level title is rendered by the parent component.
   */
  hideTitle?: boolean
}

type ConfirmationStepProps = {
  cspName: string
  resource: {
    id: string | number | undefined
    name: string | undefined | null
    type: UseResourceLinksByLinkTypeDataProps['resourceType']
    humanReadableType: string
    baseUrl: string
  }
  isDeleteOperation: boolean
} & ConfirmationStepConfig

function ConfirmationStep({
  resource,
  cspName,
  isDeleteOperation,
  promptLabel,
  promptResourceLabel,
  confirmationActionVerb,
  confirmationActionNoun,
  confirmationActionLabel,
  resourceLabel,
  confirmationFieldName = resourceNameInputKey,
  showLinkedResourcesTable = false,
  linkedResourcesTable,
  customDangerMessage,
  hideTitle = false,
}: ConfirmationStepProps) {
  const { register, errors, control } = useFormContext()
  const resolvedResourceLabel =
    resourceLabel ?? resource.name ?? resource.humanReadableType
  const resolvedResourceLabelDisplay =
    resolvedResourceLabel ?? resource.humanReadableType
  const resolvedActionVerb =
    confirmationActionVerb ?? (isDeleteOperation ? 'delete' : 'remove')
  const resolvedActionNoun =
    confirmationActionNoun ??
    confirmationActionLabel ??
    (isDeleteOperation ? 'deletion' : 'removal')
  const promptLabelResourceName =
    promptResourceLabel ?? resource.humanReadableType
  const shouldRenderResourceLabelInPrompt = !promptLabel

  const resolvedPromptLabel =
    promptLabel ??
    `To confirm ${resolvedActionNoun}, type the exact ${promptLabelResourceName} name:`

  const titleAction = resolvedActionVerb
    ? resolvedActionVerb[0]?.toUpperCase() + resolvedActionVerb.slice(1)
    : 'Remove'

  const titlePrefix = titleAction

  /**
   * Show a custom warning when the caller passes one.
   * When not provided, use a generic warning that explains
   * the operation has a permanent impact.
   */
  const getDangerMessage = () => {
    if (customDangerMessage) return customDangerMessage

    // TODO: remove this, specific resource type rules should move to route specific files
    if (
      resource.type === 'organizations' ||
      resource.type === 'projects' ||
      resource.type === 'environments'
    ) {
      return `Proceeding with this action will permanently ${resolvedActionVerb} this ${resource.humanReadableType} and remove access to all its action history, deployment logs, and configuration records. This action CANNOT BE UNDONE!`
    }

    return `Proceeding with this action will permanently ${resolvedActionVerb} this ${resource.humanReadableType} and can affect related resources. This action CANNOT BE UNDONE!`
  }

  return (
    <>
      {!hideTitle && (
        <Text
          title={`${titlePrefix} ${resource.humanReadableType}: "${resolvedResourceLabel}"`}
        />
      )}
      <div
        style={{
          paddingTop: '1rem',
        }}
      >
        <ReviewContentComponent
          content={getDangerMessage()}
          prefix="DANGER:"
          icon="cloudWarning"
          iconColor={getColor('red.500')}
          backgroundColor={getColor('red.300')}
        />
      </div>
      <ConditionalComponent condition={showLinkedResourcesTable}>
        {linkedResourcesTable ?? (
          <ResourceLinksTable
            label="resources that will be unlinked"
            operation="unlinked"
            linkType="child"
            resourceType={resource.type}
            resourceId={int(resource.id)}
            basePath={resource.baseUrl}
          />
        )}
      </ConditionalComponent>
      <FlexContainer
        direction="column"
        align="stretch"
        gap="20px"
      >
        <div>
          <Label
            value={
              shouldRenderResourceLabelInPrompt ? (
                <>
                  {resolvedPromptLabel}{' '}
                  <strong>{`"${resolvedResourceLabelDisplay}"`}</strong>
                </>
              ) : (
                resolvedPromptLabel
              )
            }
          />
          <Input
            name={confirmationFieldName}
            type="text"
            ref={register({
              required: true,
              validate: (value) =>
                value === resolvedResourceLabel || resourceNameErrorMsg,
            })}
            error={errors[confirmationFieldName]}
            data-testid={confirmationFieldName}
          />
          <ConditionalComponent condition={isDeleteOperation}>
            {/* For delete (not remove), require one extra checkbox confirmation. */}
            <FlexContainer align="center">
              <Controller
                name={confirmCheckboxInputKey}
                control={control}
                rules={{
                  required: true,
                }}
                render={({ ref: _ref, ...field }) => (
                  <CheckBox
                    {...field}
                    checked={field.value}
                    onChange={(e) => field.onChange(e.target.checked)}
                    hasError={errors[confirmCheckboxInputKey]}
                    isControlled={false}
                  />
                )}
              />
              <AcknowledgmentText>
                I acknowledge potential post-deletion financial implications for
                this <strong>{cspName}</strong> server's account related to disk
                volumes maintenance.
              </AcknowledgmentText>
            </FlexContainer>
          </ConditionalComponent>
        </div>
      </FlexContainer>
    </>
  )
}

export {
  ConfirmationStep,
  confirmCheckboxInputKey,
  resourceNameErrorMsg,
  resourceNameInputKey,
}
export type { ConfirmationStepConfig }
