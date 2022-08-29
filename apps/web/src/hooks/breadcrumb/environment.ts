import { useEffect } from 'react'

import { SdkModels } from '@devopness/sdk-js'

import { BreadcrumbsStyleType } from '../breadcrumb'
import { HistoryLocationProps } from '../useLocation'
import {
  breadcrumbFetchOptions,
  Route,
  getProfileBreadcrumb,
  navigateTo,
} from './'
import { useBreadcrumb } from 'src/app/redux/breadcrumb'
import { useUI } from 'src/app/redux/ui'
import { CrumbProps } from 'src/components/BreadCrumbs'
import { ButtonType } from 'src/components/Button'
import { DropdownOption } from 'src/components/Dropdown'
import { SubMenuButtonProps, SubMenuButtonType } from 'src/components/SubMenu'
import { getColor, getMiniCardBackground } from 'src/helpers/theme'
import { Params } from 'src/redux/routes/reducer'
import useEnvironment from 'src/services/hooks/environment'
import useProject from 'src/services/hooks/project'

const ROUTES = [
  '/projects/[0-9]+/environments[/]?$',
  '/projects/[0-9]+/environments/[0-9]+[/]?$',
  '/projects/[0-9]+/environments/add[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/edit[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/members[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/members/add[/]?$',
]

interface GetStaticData {
  navigateBasePath: string
  breadcrumbEnvironments: CrumbProps[]
  breadcrumbsStyle: BreadcrumbsStyleType
  isProjectOwner: boolean
  ownerActions: DropdownOption[]
  submenuButtons: SubMenuButtonProps
}

interface BreadcrumbList {
  regex: string
  data(
    data: GetStaticData,
    environmentId: string | undefined,
    projectId: string | undefined,
    project: SdkModels.Project,
    environment: SdkModels.Environment | undefined,
    setDeleteDialog: (open: boolean) => void
  ): Route
}

const isProjectOnBoarding = () => {
  const storageValue = localStorage.getItem('@project_on_boarding')
  return storageValue?.includes('true')
}

const getStaticData = (
  project: SdkModels.Project,
  profileId: number,
  projectId?: string
): GetStaticData => {
  const isProjectOwner = project.created_by_user?.id === profileId
  const profileBreadcrumb = getProfileBreadcrumb(project, isProjectOwner)

  const navigateBasePath = `/projects/${projectId}/environments`
  const breadcrumbsStyle = {
    borderColor: '#FF8700',
    backgroundColor: '#FFF6F0',
  }
  const ownerActions = [
    {
      label: 'All environments',
      onClick: navigateTo(`${navigateBasePath}/`),
      active: true,
      activeColor: getColor('navigationActivePage'),
    },
    {
      label: 'Add environment',
      onClick: navigateTo(`${navigateBasePath}/add/`),
    },
  ]

  const submenuButtons = {
    label: 'ADD ENVIRONMENT',
    backgroundColor: getColor('environment'),
    borderColor: getColor('environment'),
    typeAction: SubMenuButtonType.Link,
    onClick: navigateTo(`${navigateBasePath}/add/`),
    disabled: !isProjectOwner,
    title: isProjectOwner
      ? ''
      : 'Only the owner of the project can manage environments',
  }
  const breadcrumbEnvironments: CrumbProps[] = [
    profileBreadcrumb,
    {
      badge: {
        bgColor: getMiniCardBackground(project.id),
      },
      label: project.name,
      onClick: isProjectOwner
        ? navigateTo(`/projects/${projectId}/`)
        : navigateTo(`${navigateBasePath}/`),
      list: [],
    },
  ]

  return {
    navigateBasePath,
    breadcrumbEnvironments,
    breadcrumbsStyle,
    isProjectOwner,
    ownerActions,
    submenuButtons,
  }
}

const getEnvironmentBreadcrumb = (): BreadcrumbList[] => {
  return [
    {
      regex: '/projects/[0-9]+/environments[/]?$',
      data: (data) => ({
        regex: '/projects/[0-9]+/environments[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            ...data.breadcrumbEnvironments,
            {
              label: 'Environments',
              onClick: () => {},
              list: [],
              icon: {
                name: 'cubes',
                bgColor: getColor('environment'),
              },
            },
          ],
          subcrumbs: [
            {
              label: 'All environments',
              list: data.isProjectOwner ? data.ownerActions : [],
            },
          ],
          submenuButtons: [data.submenuButtons],
        },
      }),
    },
    {
      regex: '/projects/[0-9]+/environments/add[/]?$',
      data: (data) => ({
        regex: '/projects/[0-9]+/environments/add[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: data.breadcrumbEnvironments,
          subcrumbs: [
            {
              label: 'All environments',
              list: [],
              onClick: navigateTo(`${data.navigateBasePath}/`),
            },
            { label: 'Add', list: [] },
          ],
          submenuButtons: [],
        },
      }),
    },
    {
      regex: `/projects/[0-9]+/environments/[0-9]+[/]?$`,
      data: (data, environmentId, projectId, project, environment) => ({
        regex: `/projects/[0-9]+/environments/[0-9]+[/]?$`,
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            ...data.breadcrumbEnvironments,
            {
              icon: {
                name: 'cubes',
                bgColor: getColor('environment'),
              },
              label: environment ? environment.name : '',
              list: [],
              onClick: navigateTo(`${data.navigateBasePath}/${environmentId}/`),
            },
          ],
          subcrumbs: [{ label: 'Environment resources', list: [] }],
          submenuButtons: [
            {
              label: 'MEMBERS',
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(
                `${data.navigateBasePath}/${environmentId}/members/`
              ),
            },
          ],
        },
      }),
    },
    {
      regex: '/projects/[0-9]+/environments/[0-9]+/edit[/]?$',
      data: (
        data,
        environmentId,
        projectId,
        project,
        environment,
        setDeleteDialog
      ) => ({
        regex: '/projects/[0-9]+/environments/[0-9]+/edit[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: data.breadcrumbEnvironments,
          subcrumbs: environment
            ? [
                {
                  label: environment.name,
                  list: [
                    {
                      label: 'All environments',
                      onClick: navigateTo(`${data.navigateBasePath}/`),
                    },
                    {
                      label: 'Add environment',
                      onClick: navigateTo(`${data.navigateBasePath}/add/`),
                    },
                  ],
                  onClick: navigateTo(
                    `${data.navigateBasePath}/${environmentId}/`
                  ),
                },
                { label: 'Edit', list: [] },
              ]
            : [],
          submenuButtons: [
            {
              color: getColor('gray30'),
              icon: 'delete',
              label: 'REMOVE',
              disabled: isProjectOnBoarding(),
              buttonType: ButtonType.OutlinedAuxiliary,
              typeAction: SubMenuButtonType.Dialog,
              onClick: () => setDeleteDialog(true),
            },
          ],
          deleteDialog: {
            module: 'environments',
          },
        },
      }),
    },
    {
      regex: '/projects/[0-9]+/environments/[0-9]+/members[/]?$',
      data: (data, environmentId, projectId, project, environment) => ({
        regex: '/projects/[0-9]+/environments/[0-9]+/members[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            ...data.breadcrumbEnvironments,
            {
              icon: {
                name: 'cubes',
                bgColor: getColor('environment'),
              },
              label: environment ? environment.name : '',
              list: [],
              onClick: navigateTo(`${data.navigateBasePath}/${environmentId}/`),
            },
            {
              label: 'Members',
              onClick: () => {},
              list: [],
            },
          ],
          subcrumbs: [
            {
              label: 'All members',
              list: [
                {
                  label: 'All members',
                  onClick: navigateTo(
                    `${data.navigateBasePath}/${environmentId}/members/`
                  ),
                  active: true,
                  activeColor: getColor('navigationActivePage'),
                },
                {
                  label: 'Add member',
                  onClick: navigateTo(
                    `${data.navigateBasePath}/${environmentId}/members/add/`
                  ),
                },
              ],
            },
          ],
          submenuButtons: [
            {
              label: 'ADD MEMBER',
              backgroundColor: getColor('environment'),
              borderColor: getColor('environment'),
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(
                `${data.navigateBasePath}/${environmentId}/members/add/`
              ),
              disabled: !data.isProjectOwner,
              title: data.isProjectOwner
                ? ''
                : 'Only the owner of the project can manage members',
            },
          ],
        },
      }),
    },
    {
      regex: '/projects/[0-9]+/environments/[0-9]+/members/add[/]?$',
      data: (data, environmentId) => ({
        regex: '/projects/[0-9]+/environments/[0-9]+/members/add[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            ...data.breadcrumbEnvironments,
            {
              label: 'Members',
              onClick: () => {},
              list: [],
            },
          ],
          subcrumbs: [
            {
              label: 'Add member',
              list: [
                {
                  label: 'All members',
                  onClick: navigateTo(
                    `${data.navigateBasePath}/${environmentId}/members/`
                  ),
                  activeColor: getColor('navigationActivePage'),
                },
                {
                  label: 'Add member',
                  onClick: navigateTo(
                    `${data.navigateBasePath}/${environmentId}/members/add/`
                  ),
                  active: true,
                  activeColor: getColor('navigationActivePage'),
                },
              ],
            },
          ],
          submenuButtons: [],
        },
      }),
    },
  ]
}

export const useEnvironmentBreadcrumb = (
  { projectId, environmentId }: Params,
  profile: SdkModels.User,
  location: HistoryLocationProps
) => {
  const { project } = useProject(projectId, breadcrumbFetchOptions)
  const { data: environmentData } = useEnvironment(
    environmentId,
    breadcrumbFetchOptions
  )
  const { setDeleteDialog } = useUI()

  const { setBreadcrumb } = useBreadcrumb()

  useEffect(() => {
    const isCurrentRoute = ROUTES.some((route) =>
      location.pathname.match(route)
    )

    if (project && isCurrentRoute) {
      const routeOptions = getEnvironmentBreadcrumb()
      const currentOptions = routeOptions.find(({ regex }) =>
        location.pathname.match(regex)
      ) as BreadcrumbList

      const genericData = getStaticData(project.data, profile.id, projectId)

      setBreadcrumb({
        ...currentOptions.data(
          genericData,
          environmentId,
          projectId,
          project,
          environmentData,
          setDeleteDialog
        ),
        path: location.pathname,
      })
    }
  }, [
    project,
    profile?.id,
    environmentId,
    environmentData,
    projectId,
    location,
  ])
  return {}
}
