import { SdkModels } from '@devopness/sdk-js'
import { navigate } from '@reach/router'
import { useCallback, useEffect, useMemo, useState } from 'react'

import { SubMenuButtonProps, SubMenuButtonType } from '../components/SubMenu'
import { ButtonType } from '../components/Button'
import { CrumbProps } from '../components/BreadCrumbs'
import { NavigateOptionProps } from '../components/SubMenu/Navigate'

import { DeleteDialogProps } from '../utils/DeleteDialogUtils'

import { getColor, getMiniCardBackground } from '../helpers/theme'

import { useProfile } from '../app/redux/profile'
import { useBreadcrumb } from 'src/app/redux/breadcrumb'

import { useDeployments } from '../app/redux/deployments'
import { useEnvironments } from '../redux/environments'
import { useProjects } from '../app/redux/projects'
import { useSourceProviders } from '../redux/source-providers'
import { useUI } from '../app/redux/ui'
import { useCloudProviders } from 'src/redux/cloud-providers'
import useIsProjectOwner from './useIsProjectOwner'
import useLocation from './useLocation'

export interface Route {
  /**
   * Route regex
   */
  regex: string
  /**
   * Navigate settings
   */
  meta: {
    /**
     * Breadcrumbs settings
     */
    breadcrumbs: CrumbProps[]
    /**
     * Subcrumbs settings
     */
    subcrumbs: NavigateOptionProps[]
    /**
     * Button settings in the submenu
     */
    submenuButtons: SubMenuButtonProps[]
    /**
     * Dialog box setting to remove records
     */
    deleteDialog?: DeleteDialogProps
    /**
     * Breadcrumb style manually
     */
    breadcrumbsStyle: {
      borderColor: string
      backgroundColor: string
    }
  }
}
const isProjectOnBoarding = () => {
  const storageValue = localStorage.getItem('@project_on_boarding')
  return storageValue?.includes('true')
}

const navigateTo = (to: string) => () =>
  navigate(to, {
    state: {
      previous_pathname: location.pathname,
    },
  })

const useNavigationOptions = (): Route[] => {
  const [navigationOptions, setNavigationOptions] = useState<Route[]>([])

  const { profile } = useProfile()
  const { setDeleteDialog } = useUI()
  const { openedProject } = useProjects()
  const { openedProvider, providers } = useSourceProviders()
  const { openedCredential } = useCloudProviders()
  const { openedEnvironment } = useEnvironments()
  const { openedDeployment } = useDeployments()
  const { location } = useLocation()
  const { currentBreadcrumb } = useBreadcrumb()
  const isProjectOwner = useIsProjectOwner()

  const handleOpenDeleteDialog = useCallback(
    () => () => setDeleteDialog(true),
    []
  )

  const buttonAddMember: SubMenuButtonProps | undefined = useMemo(() => {
    const projectData = openedProject.data
    const environmentData = openedEnvironment.data

    if (projectData !== null && environmentData !== null) {
      const navigateBasePath = `/projects/${projectData.id}/environments/${environmentData.id}/`

      return {
        label: 'ADD MEMBER',
        backgroundColor: getColor('environment'),
        borderColor: getColor('environment'),
        typeAction: SubMenuButtonType.Link,
        onClick: navigateTo(`${navigateBasePath}members/add/`),
        disabled: !isProjectOwner,
        title: isProjectOwner
          ? ''
          : 'Only the owner of the project can manage members',
      }
    }
  }, [openedProject.data, openedEnvironment.data, isProjectOwner])

  const handleLinkProvider = useCallback(
    (providerName: SdkModels.SocialAccountProvider) => () => {
      if (providers.links) {
        const selectedLinkProvider = providers.links[providerName]
        window.location.replace(selectedLinkProvider)
      }
    },
    [providers.links]
  )

  const getProfileBreadcrumb = (
    project: SdkModels.ProjectRelation
  ): CrumbProps => ({
    badge: {
      bgColor: isProjectOwner ? '#4a526a' : '#fdba62',
      textColor: isProjectOwner ? '#FFF' : '#4a526a',
    },
    label: `${project.created_by_user?.name}`,
    onClick: navigateTo('/projects'),
    list: [],
  })

  const providersAdd = [
    {
      label: 'Bitbucket',
      icon: { name: 'bitbucket' },
      onClick: handleLinkProvider(SdkModels.SocialAccountProvider.Bitbucket),
    },
    {
      label: 'GitLab',
      icon: { name: 'gitlab' },
      onClick: handleLinkProvider(SdkModels.SocialAccountProvider.Gitlab),
    },
    {
      label: 'GitHub',
      icon: { name: 'github' },
      onClick: handleLinkProvider(SdkModels.SocialAccountProvider.Github),
    },
  ]

  const navigationOptionsSourceProviders: Route[] = useMemo((): Route[] => {
    const breadcrumbsStyle = {
      borderColor: '#786efd',
      backgroundColor: '#f2f2fa',
    }

    const profileBreadcrumb = {
      badge: {
        bgColor: '#4a526a',
        textColor: '#FFF',
      },
      label: `${profile.data?.name}`,
      onClick: navigateTo('/projects'),
      list: [],
    }

    let optionsSourceProviders: Route[] = [
      {
        regex: '/profile/source-providers[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: [
            profileBreadcrumb,
            { label: 'Source Providers', list: [], onClick: () => {} },
          ],
          subcrumbs: [{ label: 'All source providers', list: [] }],
          submenuButtons: [
            {
              label: 'ADD SOURCE PROVIDER',
              backgroundColor: getColor('provider'),
              borderColor: getColor('provider'),
              typeAction: SubMenuButtonType.Dropdown,
              list: providersAdd,
            },
          ],
        },
      },
      {
        regex: '/profile/source-providers/add[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: [
            profileBreadcrumb,
            { label: 'Source Providers', list: [], onClick: () => {} },
          ],
          subcrumbs: [
            {
              label: 'All source providers',
              list: [],
              onClick: navigateTo('/profile/source-providers/'),
            },
            { label: 'Add', list: [] },
          ],
          submenuButtons: [],
        },
      },
    ]

    const navigateBasePath = '/profile'

    if (openedProvider.data !== null) {
      optionsSourceProviders = [
        ...optionsSourceProviders,
        {
          regex: '/profile/source-providers/[0-9]+[/]?$',
          meta: {
            breadcrumbsStyle,
            breadcrumbs: [
              profileBreadcrumb,
              {
                label: 'Source Providers',
                list: [],
                onClick: navigateTo(`${navigateBasePath}/source-providers/`),
              },
            ],
            subcrumbs: [
              {
                label: `${openedProvider.data.provider_human_readable}`,
                list: [
                  {
                    label: 'All source providers',
                    onClick: navigateTo(
                      `${navigateBasePath}/source-providers/`
                    ),
                  },
                ],
              },
            ],
            submenuButtons: [
              {
                color: getColor('gray30'),
                icon: 'delete',
                label: 'REMOVE',
                buttonType: ButtonType.OutlinedAuxiliary,
                typeAction: SubMenuButtonType.Dialog,
                onClick: handleOpenDeleteDialog(),
              },
            ],
            deleteDialog: {
              module: 'source-providers',
            },
          },
        },
      ]
    }

    return optionsSourceProviders
  }, [openedProvider.data, providers.links, profile.data])

  const navigationOptionsCloudProviders: Route[] = useMemo((): Route[] => {
    const breadcrumbsStyle = {
      borderColor: '#786efd',
      backgroundColor: '#f2f2fa',
    }

    const profileBreadcrumb = {
      badge: {
        bgColor: '#4a526a',
        textColor: '#FFF',
      },
      label: `${profile.data?.name}`,
      onClick: navigateTo('/projects'),
      list: [],
    }

    const navigateBasePath = '/profile'

    let optionsCloudProviders: Route[] = [
      {
        regex: '/profile/cloud-providers[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: [
            profileBreadcrumb,
            { label: 'Cloud Providers', list: [], onClick: () => {} },
          ],
          subcrumbs: [
            {
              label: 'All cloud providers',
              list: [
                {
                  label: 'All cloud providers',
                  onClick: navigateTo(`${navigateBasePath}/cloud-providers`),
                  active: true,
                  activeColor: getColor('navigationActivePage'),
                },
                {
                  label: 'Add cloud provider',
                  onClick: navigateTo(
                    `${navigateBasePath}/cloud-providers/add`
                  ),
                },
              ],
            },
          ],
          submenuButtons: [
            {
              label: 'ADD CLOUD PROVIDER',
              backgroundColor: getColor('provider'),
              borderColor: getColor('provider'),
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(`${navigateBasePath}/cloud-providers/add`),
            },
          ],
        },
      },
      {
        regex: '/profile/cloud-providers/add[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: [
            profileBreadcrumb,
            { label: 'Cloud Providers', list: [], onClick: () => {} },
          ],
          subcrumbs: [
            {
              label: 'All cloud providers',
              list: [],
              onClick: navigateTo('/profile/cloud-providers/'),
            },
            { label: 'Add', list: [] },
          ],
          submenuButtons: [],
        },
      },
    ]

    if (openedCredential.data !== null) {
      optionsCloudProviders = [
        ...optionsCloudProviders,
        {
          regex: '/profile/cloud-providers/[0-9]+[/]?$',
          meta: {
            breadcrumbsStyle,
            breadcrumbs: [
              profileBreadcrumb,
              {
                label: 'Cloud Providers',
                list: [],
                onClick: navigateTo(`${navigateBasePath}/cloud-providers/`),
              },
            ],
            subcrumbs: [
              {
                label: `${openedCredential.data.name}`,
                list: [
                  {
                    label: 'All cloud providers',
                    onClick: navigateTo(`${navigateBasePath}/cloud-providers/`),
                  },
                  {
                    label: 'Add cloud provider',
                    onClick: navigateTo(
                      `${navigateBasePath}/cloud-providers/add`
                    ),
                  },
                ],
              },
            ],
            submenuButtons: [
              {
                color: getColor('gray30'),
                icon: 'delete',
                label: 'REMOVE',
                buttonType: ButtonType.OutlinedAuxiliary,
                typeAction: SubMenuButtonType.Dialog,
                onClick: handleOpenDeleteDialog(),
              },
            ],
            deleteDialog: {
              module: 'cloud-providers',
            },
          },
        },
      ]
    }

    return optionsCloudProviders
  }, [openedCredential.data, profile.data])

  const navigationOptionsProjects: Route[] = useMemo((): Route[] => {
    const navigateBasePath = '/projects'

    const breadcrumbsStyle = {
      borderColor: '#dfe6ff',
      backgroundColor: '#FFF',
    }

    let optionsProjects: Route[] = [
      {
        regex: '/projects[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: [
            {
              label: 'Projects',
              list: [],
              onClick: () => {},
            },
          ],
          subcrumbs: [
            {
              label: 'All projects',
              list: [
                {
                  label: 'All projects',
                  onClick: navigateTo(`${navigateBasePath}/`),
                  active: true,
                  activeColor: getColor('navigationActivePage'),
                },
                {
                  label: 'Add project',
                  onClick: navigateTo(`${navigateBasePath}/add/`),
                },
              ],
            },
          ],
          submenuButtons: [
            {
              color: getColor('white'),
              label: 'ADD PROJECT',
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(`${navigateBasePath}/add/`),
            },
          ],
        },
      },
      {
        regex: '/projects/add[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: [{ label: 'Projects', list: [], onClick: () => {} }],
          subcrumbs: [
            {
              label: 'All projects',
              list: [],
              onClick: navigateTo(`${navigateBasePath}/`),
            },
            { label: 'Add', list: [] },
          ],
          submenuButtons: [],
        },
      },
    ]

    if (openedProject.data !== null) {
      const project: SdkModels.Project = openedProject.data

      optionsProjects = [
        ...optionsProjects,
        {
          regex: '/projects/[0-9]+/edit[/]?$',
          meta: {
            breadcrumbsStyle,
            breadcrumbs: [
              {
                label: 'Projects',
                onClick: () => {},
                list: [],
              },
            ],
            subcrumbs: [
              {
                label: `${project.name}`,
                list: [
                  {
                    label: 'All projects',
                    onClick: navigateTo(`${navigateBasePath}/`),
                  },
                  {
                    label: 'Add project',
                    onClick: navigateTo(`${navigateBasePath}/add/`),
                  },
                ],
                onClick: navigateTo(
                  `${navigateBasePath}/${project.id}/environments/`
                ),
              },
              { label: 'Edit', list: [] },
            ],
            submenuButtons: [],
          },
        },
      ]
    }

    return optionsProjects
  }, [openedProject.data])

  useEffect(() => {
    setNavigationOptions([
      ...navigationOptionsSourceProviders,
      ...navigationOptionsCloudProviders,
      ...navigationOptionsProjects,
    ])
  }, [
    setNavigationOptions,
    location,
    currentBreadcrumb,
    profile.data,
    providers.links,
    openedProvider.data,
    openedProject.data,
    openedEnvironment.data,
    openedDeployment.data,
    openedCredential.data,
  ])

  return navigationOptions
}

export const defaultNavigation: Route = {
  regex: '',
  meta: {
    breadcrumbs: [],
    subcrumbs: [],
    submenuButtons: [],
    breadcrumbsStyle: {
      borderColor: '#dfe6ff',
      backgroundColor: '#FFF',
    },
  },
}

export default useNavigationOptions
