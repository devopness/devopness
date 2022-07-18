import { useEffect } from 'react'
import { SdkModels } from '@devopness/sdk-js'

import { getColor, getMiniCardBackground } from 'src/helpers/theme'
import {
  breadcrumbFetchOptions,
  Route,
  getProfileBreadcrumb,
  navigateTo,
  getCrumbConfigurationOption,
  navigationModuleOptions,
} from './'
import { Params } from 'src/redux/routes/reducer'
import { ButtonType } from 'src/components/Button'

import { CrumbProps } from 'src/components/BreadCrumbs'
import { SubMenuButtonType } from 'src/components/SubMenu'
import useProfile from 'src/services/hooks/profile'
import { useBreadcrumb } from 'src/app/redux/breadcrumb'
import useLocation from 'src/hooks/useLocation'
import useProject from 'src/services/hooks/project'
import useEnvironment from 'src/services/hooks/environment'

const getSshKeysBreadcrumb = (
  project: SdkModels.Project | undefined,
  environment: SdkModels.Environment | undefined,
  profileId: number
): Route[] => {
  let optionsSshKeys: Route[] = []
  if (environment && project) {
    const navigateBasePath = `/projects/${project.id}/environments/${environment.id}/ssh-keys`

    const { breadcrumbsStyle } = getCrumbConfigurationOption(
      SdkModels.ResourceType.SshKey
    )
    const isProjectOwner = project.created_by_user?.id === profileId
    const profileBreadcrumb = getProfileBreadcrumb(project, isProjectOwner)

    const breadcrumbSshKey: CrumbProps[] = [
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
        label: 'SSH Keys',
        icon: {
          name: 'key',
          bgColor: getColor('sshKey'),
        },
        onClick: navigateTo(`${navigateBasePath}/`),
        list: navigationModuleOptions(project.id, environment.id),
      },
    ]

    optionsSshKeys = [
      ...optionsSshKeys,
      {
        regex: '/projects/[0-9]+/environments/[0-9]+/ssh-keys[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: breadcrumbSshKey,
          subcrumbs: [
            {
              label: 'All SSH Keys',
              list: [
                {
                  label: 'All SSH Keys',
                  onClick: navigateTo(`${navigateBasePath}/`),
                  active: true,
                  activeColor: getColor('navigationActivePage'),
                },
                {
                  label: 'Add SSH Key',
                  onClick: navigateTo(`${navigateBasePath}/add/`),
                },
              ],
            },
          ],
          submenuButtons: [
            {
              label: 'Actions',
              borderColor: getColor('sshKey'),
              color: getColor('sshKey'),
              typeAction: SubMenuButtonType.Link,
              buttonType: ButtonType.OutlinedSecondary,
              onClick: navigateTo(`../ssh-keys/actions/`),
            },
            {
              label: 'ADD SSH Key',
              backgroundColor: getColor('sshKey'),
              borderColor: getColor('sshKey'),
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(`${navigateBasePath}/add/`),
            },
          ],
        },
      },
      {
        regex: '/projects/[0-9]+/environments/[0-9]+/ssh-keys/actions[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: breadcrumbSshKey,
          subcrumbs: [
            {
              label: 'All SSH Keys',
              list: [
                {
                  label: 'All SSH Keys',
                  onClick: navigateTo(`${navigateBasePath}/`),
                  active: true,
                  activeColor: getColor('navigationActivePage'),
                },
                {
                  label: 'Add SSH Key',
                  onClick: navigateTo(`${navigateBasePath}/add/`),
                },
              ],
            },
            {
              label: 'Actions',
              list: [],
            },
          ],
          submenuButtons: [],
        },
      },
    ]
  }
  return optionsSshKeys
}

export const useSshKeysBreadcrumb = ({ projectId, environmentId }: Params) => {
  const { location } = useLocation()
  const { project } = useProject(projectId, breadcrumbFetchOptions)
  const { data: environmentData } = useEnvironment(
    environmentId,
    breadcrumbFetchOptions
  )
  const { profile } = useProfile(breadcrumbFetchOptions)
  const { setBreadcrumb } = useBreadcrumb()

  useEffect(() => {
    if (project) {
      const routeOptions = getSshKeysBreadcrumb(
        project.data,
        environmentData,
        profile?.id
      )
      const currentOptions = routeOptions.find(({ regex }) =>
        location.pathname.match(regex)
      )
      if (currentOptions) {
        setBreadcrumb({ ...currentOptions, path: location.pathname })
      }
    }
  }, [project, profile?.id, environmentData, projectId, location])
  return {}
}
