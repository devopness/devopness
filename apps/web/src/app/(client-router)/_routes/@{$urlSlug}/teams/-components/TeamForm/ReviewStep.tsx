import { useMemo } from 'react'
import { Alert } from '@devopness/ui-react'
import { Text } from 'src/components/Forms'
import ReviewBoxComponent from 'src/components/Forms/ReviewBox'
import ReviewContentComponent from 'src/components/Forms/ReviewBox/ReviewContent'
import { EMPTY_CONTENT } from 'src/constants/content'
import {
  resourceTypeHumanReadable as label,
  resourceTypeToBackgroundColor,
  resourceTypeToColor,
  resourceTypeToIcon,
} from 'src/constants/resourceTypes'
import ConditionalComponent from 'src/helpers/ConditionalComponent'
import { getColor } from 'src/helpers/theme'
import { useFormValues } from 'src/hooks/useFormValues'
import type { useRoles } from 'src/services/hooks/roles'

import type { TeamFormData } from './index'

interface ReviewStepProps {
  teamName?: string
  roles: ReturnType<typeof useRoles>['data']
}

function ReviewStep({ teamName, roles }: ReviewStepProps) {
  const formValues = useFormValues<TeamFormData>()

  const selectedRoleId =
    formValues.role?.value !== 'redirect' ? formValues.role?.value : undefined

  const selectedRole = useMemo(
    () => roles.find((role) => role.id === selectedRoleId),
    [
      roles,
      selectedRoleId,
    ]
  )

  const sortedPermissions = useMemo(
    () => (selectedRole?.permissions ?? []).toSorted(),
    [
      selectedRole,
    ]
  )

  if (!formValues.name) {
    return (
      <Alert
        type="warning"
        alertDescription="Please provide a name in the previous step"
      />
    )
  }

  return (
    <>
      <Text
        title="Review team details"
        subTitle="Check your team settings before submitting"
      />
      <ReviewBoxComponent>
        <ReviewContentComponent
          content={`${label.team}: ${formValues.name || teamName || EMPTY_CONTENT}`}
          icon={resourceTypeToIcon.team}
          iconBackgroundColor={getColor(resourceTypeToColor.team)}
          iconColor={getColor(resourceTypeToBackgroundColor.team)}
          fontWeightBold
        />
      </ReviewBoxComponent>

      <ConditionalComponent condition={!!selectedRole}>
        <ReviewBoxComponent type="default">
          <ReviewContentComponent
            content={`Organization Role: ${selectedRole?.name || EMPTY_CONTENT}`}
            icon={resourceTypeToIcon.role}
            iconColor={getColor('slate.400')}
          />
          <ReviewContentComponent
            content={`Description: ${selectedRole?.description || EMPTY_CONTENT}`}
            icon="description"
            iconColor={getColor('slate.400')}
          />
        </ReviewBoxComponent>
        <ReviewBoxComponent type="default">
          <ReviewContentComponent
            content={`Permissions (${selectedRole?.permissions.length ?? 0})`}
            icon="key"
            iconColor={getColor('slate.400')}
            fontWeightBold
          />
          <ConditionalComponent condition={sortedPermissions.length > 0}>
            <div
              style={{
                marginLeft: '2.5rem',
                marginTop: '0.5rem',
                maxHeight: '250px',
                overflowY: 'auto',
              }}
            >
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, 1fr)',
                  gap: '0.25rem 1rem',
                  fontFamily: 'Roboto',
                  fontSize: '13px',
                  lineHeight: '18px',
                  color: '#2e364e',
                }}
              >
                {sortedPermissions.map((permission) => (
                  <div
                    key={permission}
                    style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}
                  >
                    • {permission}
                  </div>
                ))}
              </div>
            </div>
          </ConditionalComponent>
          <ConditionalComponent condition={sortedPermissions.length === 0}>
            <div
              style={{
                marginLeft: '2.5rem',
                marginTop: '0.5rem',
                fontFamily: 'Roboto',
                fontSize: '13px',
                lineHeight: '18px',
                color: getColor('slate.400'),
                fontStyle: 'italic',
              }}
            >
              No permissions assigned to this role
            </div>
          </ConditionalComponent>
        </ReviewBoxComponent>
      </ConditionalComponent>

      <ConditionalComponent condition={!selectedRole}>
        <ReviewBoxComponent type="default">
          <ReviewContentComponent
            content={`Organization Role: ${EMPTY_CONTENT}`}
            icon={resourceTypeToIcon.role}
            iconColor={getColor('slate.400')}
          />
        </ReviewBoxComponent>
      </ConditionalComponent>
    </>
  )
}

export { ReviewStep }
