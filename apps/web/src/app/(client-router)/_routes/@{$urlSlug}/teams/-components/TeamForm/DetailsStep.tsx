import { useState } from 'react'
import { Button, Input } from '@devopness/ui-react'
import queryString from 'query-string'
import { Controller, useFormContext } from 'react-hook-form'
import { Label, Select } from 'src/components/Forms'
import ReviewContentComponent from 'src/components/Forms/ReviewBox/ReviewContent'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'
import ConditionalComponent from 'src/helpers/ConditionalComponent'
import iconLoader from 'src/helpers/iconLoader'
import { getColor } from 'src/helpers/theme'
import { useFormValues } from 'src/hooks/useFormValues'
import type { useTeam } from 'src/services/hooks/team'
import { Redirect } from 'src/utils/router-redirect'
import { isDefined } from 'src/utils/type-guards'

import Header from './Header'
import type { TeamFormData } from './index'

interface DetailsStepProps {
  team: ReturnType<typeof useTeam>['data']
  urlSlug: string
  teamId?: number
  roleOptions: Array<{
    value: number | string
    label: string
    icon?: string
    isCreateLink?: boolean
  }>
  currentRoleId?: number
  isLoadingRoles: boolean
  isEditMode: boolean
  shouldEnableRoleEdit: boolean
}

function DetailsStep({
  team,
  urlSlug,
  teamId,
  roleOptions,
  currentRoleId,
  isLoadingRoles,
  isEditMode,
  shouldEnableRoleEdit,
}: DetailsStepProps) {
  const { register, errors, control, formState } = useFormContext()
  const formValues = useFormValues<TeamFormData>()

  const [
    isRoleEditReadOnly,
    setIsRoleEditReadOnly,
  ] = useState(!shouldEnableRoleEdit)

  const [
    showRoleEditWarningMessage,
    setShowRoleEditWarningMessage,
  ] = useState(false)

  // Handle "Add role" option selected
  if (isEditMode && formValues.role?.value === 'add-new-role') {
    const queryParams = queryString.stringify({
      returnTo: `/@${urlSlug}/teams/${teamId}/edit`,
    })

    return <Redirect to={`/@${urlSlug}/roles/add?${queryParams}`} />
  }

  return (
    <>
      <Header />

      <Label
        value="Name"
        helpValue={`The name of your team.`}
      />
      <Input
        key="team_name"
        name="name"
        type="text"
        placeholder="Developers"
        defaultValue={team?.name}
        error={errors?.name}
        ref={register({
          required: true,
        })}
      />

      {isEditMode && (
        <>
          <Label
            key="role_label"
            value="Role"
            isOptional
            helpValue={`The organization ${label.role} grants permissions for organization-wide actions`}
          />
          <div
            style={{
              display: 'flex',
              gap: '0.625rem',
            }}
          >
            <Controller
              control={control}
              render={({ ref, ...controllerProps }) => (
                <Select<number | string>
                  isClearable={!isRoleEditReadOnly}
                  inputref={ref}
                  options={roleOptions}
                  error={formState.errors?.role}
                  isLoading={isLoadingRoles}
                  readOnly={isRoleEditReadOnly}
                  shouldAutoSelectSingleOption={false}
                  {...controllerProps}
                />
              )}
              key="role"
              name="role"
              defaultValue={
                currentRoleId
                  ? (roleOptions.find((r) => r.value === currentRoleId) ?? null)
                  : null
              }
            />
            <ConditionalComponent condition={isDefined(team)}>
              <Button
                type="button"
                style={{
                  borderColor: getColor('slate.300'),
                  backgroundColor: getColor('gray.200'),
                }}
                buttonType="outlinedAuxiliary"
                onClick={() => {
                  setIsRoleEditReadOnly((enabled) => !enabled)
                  setShowRoleEditWarningMessage((enabled) => !enabled)
                }}
              >
                {iconLoader('edit', 18, getColor('slate.400'))}
              </Button>
            </ConditionalComponent>
          </div>

          <ConditionalComponent condition={showRoleEditWarningMessage}>
            <div
              style={{
                paddingTop: '1rem',
              }}
            >
              <ReviewContentComponent
                icon="cloudWarning"
                iconColor={getColor('amber.500')}
                backgroundColor={getColor('amber.150')}
                noPrefixMargin
                prefix="WARNING:"
                content={`
                  After changing the organization ${label.role}, ${label.team} members will have
                  different permissions for organization-wide actions. This does not affect ${label.roles}
                  assigned when the ${label.team} is linked to ${label.projects} or ${label.environments}.
                `}
              />
            </div>
          </ConditionalComponent>
        </>
      )}
    </>
  )
}

export default DetailsStep
