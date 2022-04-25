import { useEffect } from 'react'
import { SdkModels } from '@devopness/sdk-js'

import useProfile from 'src/services/hooks/profile'
import { useBreadcrumb } from 'src/app/redux/breadcrumb'
import useProjects from 'src/services/hooks/projects'
import { DropdownOption } from 'src/components/Dropdown'
import { ButtonType } from 'src/components/Button'
import { SubMenuButtonType } from 'src/components/SubMenu'
import { Params } from 'src/redux/routes/reducer'

import { getColor, getMiniCardBackground } from 'src/helpers/theme'
import {
  breadcrumbFetchOptions,
  getProfileBreadcrumb,
  navigateTo,
  getCrumbConfigurationOption,
} from './'
import useApplication from 'src/services/hooks/application'
import useEnvironment from 'src/services/hooks/environment'
import {
  Application,
  Environment,
  Project,
  User,
} from '@devopness/sdk-js/dist/api/generated/models'

const getDropdownModuleOption = (resourceType: SdkModels.ResourceType) => {
  const { label, icon, badge, breadcrumbsStyle } =
    getCrumbConfigurationOption(resourceType)
  return { label, icon, badge, breadcrumbsStyle }
}

const getDeploymentBreadcrumb = (
  project: Project,
  environment: Environment,
  profile: User,
  application: Application
) => {
  const isProjectOwner = project?.created_by_user?.id === profile?.id

  const navigationModuleOptions = (
    projectId: number,
    environmentId?: number
  ): DropdownOption[] => {
    let moduleOptions: DropdownOption[] = []

    if (environmentId) {
      const navigateBasePathEnvironment = `/projects/${projectId}/environments/${environmentId}`

      moduleOptions = [
        ...moduleOptions,
        {
          ...getDropdownModuleOption(SdkModels.ResourceType.Application),
          brokenSequence: false,
          onClick: navigateTo(`${navigateBasePathEnvironment}/applications/`),
          active: window.location.pathname.includes('applications/'),
          activeColor: getColor('navigationActiveSection'),
        },
        {
          ...getDropdownModuleOption(SdkModels.ResourceType.Server),
          brokenSequence: false,
          onClick: navigateTo(`${navigateBasePathEnvironment}/servers/`),
          active: window.location.pathname.includes('servers/'),
          activeColor: getColor('navigationActiveSection'),
        },
        {
          ...getDropdownModuleOption(SdkModels.ResourceType.NetworkRule),
          brokenSequence: false,
          onClick: navigateTo(`${navigateBasePathEnvironment}/network/`),
          active: window.location.pathname.includes('network/'),
          activeColor: getColor('navigationActiveSection'),
        },
        {
          ...getDropdownModuleOption(SdkModels.ResourceType.Cronjob),
          brokenSequence: false,
          onClick: navigateTo(`${navigateBasePathEnvironment}/cronjobs/`),
          active: window.location.pathname.includes('cronjobs/'),
          activeColor: getColor('navigationActiveSection'),
        },
        {
          ...getDropdownModuleOption(SdkModels.ResourceType.SshKey),
          brokenSequence: false,
          onClick: navigateTo(`${navigateBasePathEnvironment}/ssh-keys/`),
          active: window.location.pathname.includes('ssh-keys/'),
          activeColor: getColor('navigationActiveSection'),
        },
        {
          ...getDropdownModuleOption(SdkModels.ResourceType.Daemon),
          brokenSequence: false,
          onClick: navigateTo(`${navigateBasePathEnvironment}/daemons/`),
          active: window.location.pathname.includes('daemons/'),
          activeColor: getColor('navigationActiveSection'),
        },
        {
          ...getDropdownModuleOption(SdkModels.ResourceType.Service),
          brokenSequence: false,
          onClick: navigateTo(`${navigateBasePathEnvironment}/services/`),
          active: window.location.pathname.includes('services/'),
          activeColor: getColor('navigationActiveSection'),
        },
      ]
    }

    return moduleOptions
  }
  if (!application || !project?.id || !environment?.id) return []

  const profileBreadcrumb = getProfileBreadcrumb(project, isProjectOwner)
  const navigateBasePath = `/projects/${project.id}/environments/${environment.id}/applications`

  const applicationActionOptions = [
    {
      label: 'Deploy',
      onClick: navigateTo(`${navigateBasePath}/${application.id}/deploy/`),
      active: window.location.pathname.includes('/deploy/'),
      activeColor: getColor('navigationActivePage'),
    },
    {
      label: 'Deployments',
      onClick: navigateTo(`${navigateBasePath}/${application.id}/deployments/`),
      active: window.location.pathname.includes('deployments'),
      activeColor: getColor('navigationActivePage'),
    },
    {
      label: 'SSL',
      onClick: navigateTo(`${navigateBasePath}/${application.id}/ssl/`),
      active: window.location.pathname.includes('ssl'),
      activeColor: getColor('navigationActivePage'),
    },
    {
      label: 'Pipeline',
      onClick: navigateTo(`${navigateBasePath}/${application.id}/pipeline/`),
      active: window.location.pathname.includes('pipeline'),
      activeColor: getColor('navigationActivePage'),
    },
    {
      label: 'Variables',
      onClick: navigateTo(`${navigateBasePath}/${application.id}/variables/`),
      active: window.location.pathname.includes('variables'),
      activeColor: getColor('navigationActivePage'),
    },
    {
      label: 'Configuration files',
      onClick: navigateTo(`${navigateBasePath}/${application.id}/files/`),
      active: window.location.pathname.includes('files'),
      activeColor: getColor('navigationActivePage'),
    },
  ]
  const breadcrumbApplications = [
    profileBreadcrumb,
    {
      badge: {
        bgColor: getMiniCardBackground(project.id),
      },
      label: `${project.name}`,
      onClick: navigateTo(`/projects/${project.id}/environments/`),
      list: [],
    },
    {
      label: `${environment.name}`,
      onClick: navigateTo(
        `/projects/${project.id}/environments/${environment.id}/`
      ),
      list: [],
      icon: {
        name: 'cubes',
        bgColor: getColor('environment'),
      },
    },
    {
      label: 'Applications',
      icon: {
        name: 'devices',
        bgColor: getColor('applications'),
      },
      onClick: navigateTo(`${navigateBasePath}/`),
      list: navigationModuleOptions(project.id, environment.id),
    },
  ]
  return [
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/deployments[/]?$',
      meta: {
        breadcrumbsStyle: getDropdownModuleOption(
          SdkModels.ResourceType.Application
        ).breadcrumbsStyle,
        breadcrumbs: breadcrumbApplications,
        subcrumbs: [
          {
            label: `${application.name}`,
            list: [
              {
                label: 'All applications',
                onClick: navigateTo(`${navigateBasePath}/`),
              },
              {
                label: 'Add application',
                onClick: navigateTo(`${navigateBasePath}/add/`),
              },
            ],
            onClick: navigateTo(`${navigateBasePath}/${application.id}/`),
          },
          { label: 'Deployments', list: applicationActionOptions },
        ],
        submenuButtons: [
          {
            typeAction: SubMenuButtonType.Link,
            buttonType: ButtonType.OutlinedSecondary,
            label: 'DEPLOY',
            onClick: navigateTo(
              `${navigateBasePath}/${application.id}/deploy/`
            ),
          },
        ],
      },
    },
  ]
}

export const useDeploymentBreadcrumb = ({
  applicationId,
  environmentId,
  projectId,
}: Params) => {
  const { profile } = useProfile(breadcrumbFetchOptions)
  const { application } = useApplication(applicationId, breadcrumbFetchOptions)
  const { data: environment } = useEnvironment(
    environmentId,
    breadcrumbFetchOptions
  )

  const { project } = useProjects(projectId, breadcrumbFetchOptions)

  const { setBreadcrumb } = useBreadcrumb()

  useEffect(() => {
    if (project) {
      const routeOptions = getDeploymentBreadcrumb(
        project?.data,
        environment,
        profile,
        application
      )

      const currentOptions = routeOptions.find(({ regex }) =>
        location.pathname.match(regex)
      )
      if (currentOptions) {
        setBreadcrumb({ ...currentOptions, path: location.pathname })
      }
    }
  }, [project, profile, environment, application, location.pathname])
  return null
}

export default useDeploymentBreadcrumb
