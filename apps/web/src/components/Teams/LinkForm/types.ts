import type { SdkExceptions } from '@devopness/sdk-js'

/**
 * Defines the context in which the link form is being used
 * - 'RESOURCE_TO_TEAM': Linking a team TO a resource (project/environment)
 * - 'TEAM_TO_RESOURCE': Linking a resource TO a team
 */
export type LinkFormContext = 'RESOURCE_TO_TEAM' | 'TEAM_TO_RESOURCE'

/**
 * Defines the resource level being linked
 * - 'PROJECT': Project-level access (team has access to all environments)
 * - 'ENVIRONMENT': Environment-level access (team has access to specific environment)
 */
export type LinkFormResourceLevel = 'PROJECT' | 'ENVIRONMENT'

/**
 * Props for the main LinkTeamForm component
 *
 * @property context - The linking context (who initiates the link)
 * @property resourceLevel - The access level being granted
 * @property urlSlug - OPTIONAL: Organization URL slug (auto-loaded if not provided)
 * @property projectId - OPTIONAL: Required when context is RESOURCE_TO_TEAM
 * @property environmentId - OPTIONAL: Required when resourceLevel is ENVIRONMENT in RESOURCE_TO_TEAM context
 * @property teamId - OPTIONAL: Required when context is TEAM_TO_RESOURCE
 */
export interface LinkTeamFormProps {
  /** The context determines who is linking to whom */
  context: LinkFormContext

  /** The resource level determines the scope of access */
  resourceLevel: LinkFormResourceLevel

  /** Organization URL slug - auto-loaded from project if not provided */
  urlSlug?: string

  /** Project ID - required in RESOURCE_TO_TEAM context */
  projectId?: number

  /** Environment ID - required when resourceLevel is ENVIRONMENT in RESOURCE_TO_TEAM */
  environmentId?: number

  /** Team ID - required in TEAM_TO_RESOURCE context */
  teamId?: number
}

/**
 * Generic select option structure
 * Note: value is string to match existing selector component interfaces
 */
export interface SelectOption {
  value: string
  label: string
  labelDescription?: string
  isCreateLink?: boolean
  icon?: string
}

/**
 * Form data structure for RESOURCE_TO_TEAM context
 */
export interface ResourceToTeamFormData {
  team_id: SelectOption
  role_id: SelectOption
}

/**
 * Form data structure for TEAM_TO_RESOURCE context
 */
export interface TeamToResourceFormData {
  project_id: SelectOption
  environment_id?: SelectOption
  role_id: SelectOption
}

/**
 * Union type for form data based on context
 */
export type LinkTeamFormData = ResourceToTeamFormData | TeamToResourceFormData

/**
 * Hook return type for link operations
 */
export interface LinkOperationResult {
  link: (
    params: LinkParams,
    onSuccess: () => void,
    onError: (error: SdkExceptions.ApiError<unknown>) => void
  ) => void
  isMutating: boolean
}

/**
 * Parameters for link operation
 */
export interface LinkParams {
  teamId: number
  roleId: number
  projectId?: number
  environmentId?: number
}

export const ADD_NEW_OPTION_ID = 'ADD_NEW' as const

export const createAddNewOption = (label: string): SelectOption => ({
  label,
  value: ADD_NEW_OPTION_ID,
  isCreateLink: true,
  icon: 'add',
})

export function getValidationFields(
  context: LinkFormContext,
  resourceLevel: LinkFormResourceLevel
): readonly string[] {
  if (context === 'RESOURCE_TO_TEAM') {
    return [
      'team_id',
      'role_id',
    ]
  }
  return resourceLevel === 'PROJECT'
    ? [
        'project_id',
        'role_id',
      ]
    : [
        'project_id',
        'environment_id',
        'role_id',
      ]
}

export function getTitleForContext(
  context: LinkFormContext,
  resourceLevel: LinkFormResourceLevel
): string {
  if (context === 'RESOURCE_TO_TEAM') {
    return resourceLevel === 'PROJECT'
      ? 'Link Team to Project'
      : 'Link Team to Environment'
  }
  return resourceLevel === 'PROJECT'
    ? 'Link Project to Team'
    : 'Link Environment to Team'
}

export function getSubtitleForContext(
  context: LinkFormContext,
  resourceLevel: LinkFormResourceLevel
): string {
  if (context === 'RESOURCE_TO_TEAM') {
    return resourceLevel === 'PROJECT'
      ? 'Select a team and role to grant access to this project. The role defines what permissions team members will have.'
      : 'Select a team and role to grant access to this environment. The role defines what permissions team members will have.'
  }
  return resourceLevel === 'PROJECT'
    ? 'Select a project and role to grant this team access. The role defines what permissions team members will have in the selected project.'
    : 'Select an environment and role to grant this team access. The role defines what permissions team members will have in the selected environment.'
}
