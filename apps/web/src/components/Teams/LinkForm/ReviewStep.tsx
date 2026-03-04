import React, { useMemo } from 'react'
import { Alert, LoadStarship } from '@devopness/ui-react'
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

interface ResourceWithName {
  id: number
  name: string
}

interface RoleWithPermissions extends ResourceWithName {
  description?: string
  permissions: string[]
}

interface ReviewStepProps {
  isLoading: boolean
  resourceLevel: 'PROJECT' | 'ENVIRONMENT'
  context: 'TEAM_TO_RESOURCE' | 'RESOURCE_TO_TEAM'
  selectedProject?: ResourceWithName
  selectedEnvironment?: ResourceWithName
  selectedTeam?: ResourceWithName
  selectedRole?: RoleWithPermissions
}

function ReviewStep({
  isLoading,
  resourceLevel,
  context,
  selectedProject,
  selectedEnvironment,
  selectedTeam,
  selectedRole,
}: ReviewStepProps) {
  if (isLoading) return <LoadStarship />

  const hasRequiredSelections =
    context === 'TEAM_TO_RESOURCE'
      ? resourceLevel === 'ENVIRONMENT'
        ? selectedProject && selectedEnvironment && selectedRole
        : selectedProject && selectedRole
      : selectedTeam && selectedRole

  if (!hasRequiredSelections) {
    const message =
      context === 'TEAM_TO_RESOURCE'
        ? resourceLevel === 'ENVIRONMENT'
          ? 'Please select a project, environment, and role in the previous step.'
          : 'Please select a project and role in the previous step.'
        : 'Please select a team and role in the previous step.'

    return (
      <Alert
        type="warning"
        alertDescription={message}
      />
    )
  }

  const sortedPermissions = useMemo(
    () => selectedRole!.permissions.toSorted(),
    [
      selectedRole,
    ]
  )

  return (
    <>
      <Text
        title="Review team link details"
        subTitle="Check your team link settings before submitting."
      />
      <ReviewBoxComponent>
        <ConditionalComponent condition={!!selectedTeam}>
          <ReviewContentComponent
            content={`${label.team}: ${selectedTeam?.name || EMPTY_CONTENT}`}
            icon={resourceTypeToIcon.team}
            iconBackgroundColor={getColor(resourceTypeToColor.team)}
            iconColor={getColor(resourceTypeToBackgroundColor.team)}
            fontWeightBold
          />
        </ConditionalComponent>
        <ConditionalComponent condition={!!selectedProject}>
          <ReviewContentComponent
            content={`${label.project}: ${selectedProject?.name || EMPTY_CONTENT}`}
            icon={resourceTypeToIcon.project}
            iconBackgroundColor={getColor(resourceTypeToColor.project)}
            iconColor={getColor(resourceTypeToBackgroundColor.project)}
            fontWeightBold
          />
        </ConditionalComponent>
        <ConditionalComponent condition={!!selectedEnvironment}>
          <ReviewContentComponent
            content={`${label.environment}: ${selectedEnvironment?.name || EMPTY_CONTENT}`}
            icon={resourceTypeToIcon.environment}
            iconBackgroundColor={getColor(resourceTypeToColor.environment)}
            iconColor={getColor(resourceTypeToBackgroundColor.environment)}
            fontWeightBold
          />
        </ConditionalComponent>
      </ReviewBoxComponent>
      <ReviewBoxComponent type="default">
        <ReviewContentComponent
          content={`${label.role}: ${selectedRole!.name}`}
          icon={resourceTypeToIcon.role}
          iconColor={getColor(resourceTypeToColor.role)}
        />
        <ReviewContentComponent
          content={`Description: ${selectedRole!.description || EMPTY_CONTENT}`}
          icon="description"
          iconColor={getColor('slate.400')}
        />
      </ReviewBoxComponent>
      <ReviewBoxComponent type="default">
        <ReviewContentComponent
          content={`Permissions (${selectedRole!.permissions.length})`}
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
    </>
  )
}

export { ReviewStep }
