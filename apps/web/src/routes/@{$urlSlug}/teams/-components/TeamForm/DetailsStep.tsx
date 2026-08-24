import { useState } from 'react'
import { Button, Input } from '@devopness/ui-react'
import queryString from 'query-string'
import { Controller, useFormContext } from 'react-hook-form'
import { Label } from 'src/components/Forms'
import SelectCustom from 'src/components/Forms/SelectCustom'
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
  mode: 'add' | 'edit'
  shouldEnableRoleEdit: boolean
}

function DetailsStep({
  team,
  urlSlug,
  teamId,
  roleOptions,
  currentRoleId,
  isLoadingRoles,
  mode,
  shouldEnableRoleEdit,
}: DetailsStepProps) {
  const { register, errors, control, formState } = useFormContext()
  const formValues = useFormValues<TeamFormData>()

  const isEditMode = mode === 'edit'

  const [isRoleEditReadOnly, setIsRoleEditReadOnly] =
    useState(!shouldEnableRoleEdit)

  const [showRoleEditWarningMessage, setShowRoleEditWarningMessage] =
    useState(false)

  // Handle "Add role" option selected
  if (formValues.role?.value === 'add-new-role') {
    const returnPath = isEditMode
      ? `/@${urlSlug}/teams/${teamId}/edit`
      : `/@${urlSlug}/teams/add`

    const queryParams = queryString.stringify({
      returnTo: returnPath,
    })

    return <Redirect to={`/@${urlSlug}/roles/add?${queryParams}`} />
  }

  return (
    <>
      <Header mode={mode} />

      <Label
        value="Name"
        helpValue="A name that identifies this team. Examples: 'Backend Developers', 'DevOps Engineers', 'QA Team', 'Frontend Team', 'Security Team'."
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

      <Label
        key="role_label"
        value="Organization role"
        isOptional
        helpValue="Grants organization-level permissions to all team members. Examples: 'Organization Admin' can create projects and manage teams, 'Organization Member' can only view projects, 'Billing Manager' can manage subscriptions."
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
            <SelectCustom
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
            prefix="WARNING: "
            content={`Changing the ${label.organization} ${label.role} will affect ${label.team} members permissions at organization level.`}
          />
        </div>
      </ConditionalComponent>
    </>
  )
}

export default DetailsStep
