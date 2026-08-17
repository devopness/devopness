import React, { useEffect, useMemo } from 'react'
import { Button } from '@devopness/ui-react'
import { useLocation } from '@tanstack/react-router'
import { Controller, useFormContext } from 'react-hook-form'
import NoLinkedCredentialInfoBanner from 'src/components/Credentials/NoLinkedCredentialInfoBanner'
import { Label, Select } from 'src/components/Forms'
import type { OptionProps } from 'src/components/Forms'
import { buildAddNewResourceTypeOption } from 'src/helpers/buildCreateNewResourceTypeOption'
import iconLoader from 'src/helpers/iconLoader'
import { getColor } from 'src/helpers/theme'
import { useFormValues } from 'src/hooks/useFormValues'
import { useCredentialEnvironmentLink } from 'src/services/hooks/credentials'
import { Redirect } from 'src/utils/router-redirect'
import { isDefined } from 'src/utils/type-guards'

type SourceCredentialFieldFormData = {
  credential_id: OptionProps<number | 'add-credential'> | null
  setup_mode?: 'custom' | 'template'
  template_id?: string
  template_inputs?: Record<
    string,
    string | number | OptionProps<number | string> | null
  >
}

type SourceCredentialSelectProps = {
  environmentId: number
  projectId: number
  organizationSlug?: string
  providerCode?: string
  providerName?: string
  labelValue: string
  helpValue?: string
  isReadOnly?: boolean
  defaultValue?: OptionProps<number> | null
  onChange?: () => void
  onEdit?: () => void
  showEditButton?: boolean
  resourceType?: 'application' | 'server' | 'network'
}

/**
 * Keep repository and template flows on the same credential picker so the
 * add-credential redirect and empty-provider warning stay consistent.
 */
function SourceCredentialSelect({
  environmentId,
  projectId,
  organizationSlug,
  providerCode,
  providerName,
  labelValue,
  helpValue,
  isReadOnly = false,
  defaultValue = null,
  onChange,
  onEdit,
  showEditButton = false,
  resourceType = 'application',
}: SourceCredentialSelectProps) {
  const { pathname } = useLocation()
  const { control, formState, clearErrors, setValue } =
    useFormContext<SourceCredentialFieldFormData>()
  const formValues = useFormValues<SourceCredentialFieldFormData>()

  const { data: credentials, isValidating } = useCredentialEnvironmentLink({
    environmentId,
    type: 'source_provider',
    provider: providerCode,
  })

  const credentialOptions = useMemo(() => {
    const formattedCredentials = credentials.map(({ name, id }) => ({
      label: name,
      value: id,
    }))

    const addCredentialOption = buildAddNewResourceTypeOption({
      resourceType: 'credential',
      customLabel: `${providerName ?? labelValue} credential`,
    })

    return [...formattedCredentials, addCredentialOption]
  }, [credentials, labelValue, providerName])

  const shouldShowNoLinkedCredentialBanner =
    isDefined(providerCode) && !isValidating && credentials.length === 0

  const shouldDisableCredentialSelector =
    isReadOnly || !isDefined(providerCode) || shouldShowNoLinkedCredentialBanner

  const shouldPersistTemplateDraft =
    formValues.setup_mode === 'template' || isDefined(formValues.template_id)

  useEffect(() => {
    if (
      isReadOnly ||
      shouldDisableCredentialSelector ||
      isValidating ||
      credentials.length !== 1 ||
      isDefined(formValues.credential_id)
    ) {
      return
    }

    const [singleCredential] = credentials

    setValue('credential_id', {
      label: singleCredential.name,
      value: singleCredential.id,
    })
    clearErrors('credential_id')
  }, [
    clearErrors,
    credentials,
    formValues.credential_id,
    isReadOnly,
    isValidating,
    providerCode,
    setValue,
    shouldDisableCredentialSelector,
  ])

  if (formValues.credential_id?.value === 'add-credential') {
    if (shouldPersistTemplateDraft) {
      /**
       * TODO: if the credential creation flow returns to the add-application
       * page in the future, restore the saved template draft here and continue
       * the template path instead of dropping the user into the credential
       * details page.
       *
       * For now we intentionally do not persist the draft because the flow is
       * expected to end at the credential details page instead of returning to
       * the template configure step.
       */
      // saveTemplateDraft({
      //   setup_mode: formValues.setup_mode,
      //   template_id: formValues.template_id,
      //   template_inputs: formValues.template_inputs,
      // })
    }

    return (
      <Redirect
        to={`/projects/${projectId}/environments/${environmentId}/credentials/add`}
        search={{
          returnTo: pathname,
          provider: providerCode,
        }}
      />
    )
  }

  return (
    <>
      <Label
        value={labelValue}
        helpValue={helpValue}
      />
      <div
        style={{
          display: 'flex',
          gap: '0.625rem',
        }}
      >
        <Controller
          control={control}
          render={({
            ref,
            onChange: controllerOnChange,
            ...controllerProps
          }) => (
            <Select<
              NonNullable<
                SourceCredentialFieldFormData['credential_id']
              >['value']
            >
              inputref={ref}
              options={credentialOptions}
              error={formState.errors?.credential_id}
              readOnly={shouldDisableCredentialSelector}
              isLoading={isValidating}
              isClearable={!isReadOnly && isDefined(providerCode)}
              onChange={(event) => {
                controllerOnChange(event)
                clearErrors('credential_id')
                onChange?.()
              }}
              {...controllerProps}
            />
          )}
          key="credential_id"
          name="credential_id"
          rules={{
            required: true,
          }}
          defaultValue={defaultValue}
        />
        {showEditButton && onEdit ? (
          <Button
            type="button"
            style={{
              borderColor: getColor('slate.300'),
              backgroundColor: getColor('gray.200'),
            }}
            buttonType="outlinedAuxiliary"
            aria-label="Edit source credential"
            onClick={onEdit}
          >
            {iconLoader('edit', 18, getColor('slate.400'))}
          </Button>
        ) : null}
      </div>

      <NoLinkedCredentialInfoBanner
        projectId={projectId}
        environmentId={environmentId}
        organizationSlug={organizationSlug}
        providerCode={providerCode}
        providerName={providerName}
        resourceType={resourceType}
        shouldShow={
          !isValidating &&
          !credentials.length &&
          shouldShowNoLinkedCredentialBanner
        }
      />
    </>
  )
}

export type { SourceCredentialSelectProps }
export { SourceCredentialSelect }
