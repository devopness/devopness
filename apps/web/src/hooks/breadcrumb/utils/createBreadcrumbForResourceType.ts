import { navigate as reachNavigate } from '@reach/router'
import { SubMenuButtonType } from 'src/components/SubMenu'
import type { ResourceTypePlural } from 'src/constants/resourceTypes'
import {
  formatResourceTypePluralToHumanReadable,
  formatResourceTypePluralToSingular,
  resourceTypeHumanReadable as label,
  resourceTypePluralToHumanReadablePlural,
  resourceTypePluralToSettingsList,
  resourceTypePluralWithEditDisabled,
  resourceTypeToColor,
  resourceTypeToIcon,
} from 'src/constants/resourceTypes'
import { formatTextToSingular } from 'src/helpers/format'
import { getColor } from 'src/helpers/theme'
import type { BreadcrumbGenerator } from 'src/hooks/breadcrumb'
import {
  getLinkedResourceLabel,
  getResourceTypeToBeLinked,
  navigationModuleOptions,
} from 'src/hooks/breadcrumb'
import { joinPaths } from 'src/utils/joinPaths'

/**
 * TEMPORARY: Hybrid navigate function that works with both Reach Router and TanStack Router.
 *
 * During the migration, breadcrumbs need to work for both routing systems:
 * - Reach Router routes (still being migrated): /servers, /credentials, etc.
 * - TanStack Router routes (migrated): /projects/.../roles, /environments, etc.
 *
 * This wrapper uses Reach Router's navigate with string paths, which works because:
 * 1. For Reach Router routes: navigate goes directly to the Reach Router route
 * 2. For TanStack Router routes: Reach Router's catch-all delegates to TanStack Router
 *
 * TODO (Post-Migration Cleanup):
 * Once all routes are migrated to TanStack Router and Reach Router is removed:
 * 1. Remove this wrapper function
 * 2. Use TanStack Router's navigate directly from the prop
 * 3. Remove the Reach Router import
 *
 * @param path - Absolute path to navigate to
 */
const navigateTo = (path: string) => () => {
  reachNavigate(path)
}

/**
 * TEMPORARY WORKAROUND: Extract numeric IDs from pathname for deeply nested routes.
 *
 * Used when breadcrumb system doesn't provide all necessary IDs as props.
 * Specifically for pipeline steps and other 3+ level nested resources.
 *
 * TODO (Post-Migration Cleanup):
 * Once all routes are migrated to TanStack Router and breadcrumb system is refactored:
 * 1. Enhance BreadcrumbGenerateProps to include all necessary IDs as typed props:
 *    - Add pipelineId, stepId, linkedResourceId, etc. to the interface
 * 2. Pass these IDs explicitly from the breadcrumb generation logic
 * 3. Remove this helper function entirely
 * 4. Update all usages to use typed props instead of pathname parsing
 *
 * Benefits of removal:
 * - Type safety: IDs would be typed string parameters
 * - Clarity: Explicit props instead of array index magic
 * - Reliability: No dependency on URL structure
 *
 * @example
 * extractIdsFromPathname('/projects/123/environments/456/applications/789/pipelines/101/steps/234')
 * // Returns ['123', '456', '789', '101', '234']
 */
function extractIdsFromPathname(pathname: string): string[] {
  const matches = pathname.match(/\/([0-9]+)/g)
  return matches ? matches.map((match) => match.slice(1)) : []
}

function createBreadcrumbForResourceType(
  RESOURCE_TYPE_PLURAL: ResourceTypePlural
): readonly BreadcrumbGenerator[] {
  const RESOURCE_TYPE = formatResourceTypePluralToSingular(RESOURCE_TYPE_PLURAL)

  const RESOURCE_TYPE_HUMAN_READABLE =
    formatResourceTypePluralToHumanReadable(RESOURCE_TYPE_PLURAL)

  const RESOURCE_TYPE_HUMAN_READABLE_PLURAL =
    resourceTypePluralToHumanReadablePlural[RESOURCE_TYPE_PLURAL]

  return [
    {
      regex: `/projects/[0-9]+/environments/[0-9]+/${RESOURCE_TYPE_PLURAL}[/]?$`,
      generate: ({ staticData: data, projectId, environmentId, navigate }) => ({
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            ...data.sharedBreadcrumbs,
            {
              label: RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
              // Navigate to list page without query params (resets to page 1)
              onClick: navigateTo(
                `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}`
              ),
              list: navigationModuleOptions(projectId, environmentId),
              badge: {
                icon: true,
                name: resourceTypeToIcon[RESOURCE_TYPE],
                backgroundColor: getColor(resourceTypeToColor[RESOURCE_TYPE]),
              },
            },
          ],
          subcrumbs: [
            {
              label: 'All ' + RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
              list: [],
            },
          ],
          submenu: {
            actions: true,
            add: true,
          },
        },
      }),
    },
    {
      regex: `/projects/[0-9]+/environments/[0-9]+/${RESOURCE_TYPE_PLURAL}/add[/]?$`,
      generate: ({ staticData: data, projectId, environmentId, navigate }) => ({
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            ...data.sharedBreadcrumbs,
            {
              label: RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
              onClick: navigateTo(
                `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}`
              ),
              list: navigationModuleOptions(projectId, environmentId),
              badge: {
                icon: true,
                name: resourceTypeToIcon[RESOURCE_TYPE],
                backgroundColor: getColor(resourceTypeToColor[RESOURCE_TYPE]),
              },
            },
          ],
          subcrumbs: [
            {
              label: 'All ' + RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
              list: [],
              link: {
                url: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}`,
              },
            },
            {
              label: 'Add',
              list: [],
            },
          ],
        },
      }),
    },
    {
      regex: `/projects/[0-9]+/environments/[0-9]+/${RESOURCE_TYPE_PLURAL}/actions[/]?$`,
      generate: ({ staticData: data, projectId, environmentId, navigate }) => ({
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            ...data.sharedBreadcrumbs,
            {
              label: RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
              onClick: navigateTo(
                `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}`
              ),
              list: navigationModuleOptions(projectId, environmentId),
              badge: {
                icon: true,
                name: resourceTypeToIcon[RESOURCE_TYPE],
                backgroundColor: getColor(resourceTypeToColor[RESOURCE_TYPE]),
              },
            },
          ],
          subcrumbs: [
            {
              label: 'All ' + RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
              list: [],
              link: {
                url: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}`,
              },
            },
            {
              label: 'Actions',
              list: [],
            },
          ],
        },
      }),
    },
    {
      regex: `/projects/[0-9]+/environments/[0-9]+/${RESOURCE_TYPE_PLURAL}/[0-9]+[/]?$`,
      generate: ({
        staticData: data,
        projectId,
        environmentId,
        resourceId,
        resourceName,
        supportedOperations,
        navigate,
      }) => ({
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            ...data.sharedBreadcrumbs,
            {
              label: RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
              onClick: navigateTo(
                `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}`
              ),
              list: navigationModuleOptions(projectId, environmentId),
              badge: {
                icon: true,
                name: resourceTypeToIcon[RESOURCE_TYPE],
                backgroundColor: getColor(resourceTypeToColor[RESOURCE_TYPE]),
              },
            },
          ],
          subcrumbs: [
            {
              label: resourceName,
              list: [
                {
                  label: 'All ' + RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
                  onClick: navigateTo(
                    `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}`
                  ),
                },
                {
                  label: 'Add ' + RESOURCE_TYPE_HUMAN_READABLE,
                  onClick: navigateTo(
                    `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/add`
                  ),
                },
              ],
            },
          ],
          submenu: {
            deploy: supportedOperations.includes('deploy'),
            actions: true,
            edit: !resourceTypePluralWithEditDisabled.includes(
              RESOURCE_TYPE_PLURAL
            ),
            remove: supportedOperations.includes('delete'),
          },
          submenuButtons:
            RESOURCE_TYPE_PLURAL === 'applications'
              ? [
                  {
                    label: 'deployments',
                    buttonType: 'outlinedSecondary',
                    typeAction: SubMenuButtonType.NavigationLink,
                    url: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${resourceId}/deployments`,
                  },
                ]
              : undefined,
        },
      }),
    },
    {
      regex: `/projects/[0-9]+/environments/[0-9]+/${RESOURCE_TYPE_PLURAL}/[0-9]+/edit[/]?$`,
      generate: ({
        staticData: data,
        resourceName,
        projectId,
        environmentId,
        resourceId,
        navigate,
      }) => ({
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            ...data.sharedBreadcrumbs,
            {
              label: RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
              onClick: navigateTo(
                `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}`
              ),
              list: navigationModuleOptions(projectId, environmentId),
              badge: {
                icon: true,
                name: resourceTypeToIcon[RESOURCE_TYPE],
                backgroundColor: getColor(resourceTypeToColor[RESOURCE_TYPE]),
              },
            },
          ],
          subcrumbs: [
            {
              label: resourceName,
              link: {
                url: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${resourceId}`,
              },
              list: [
                {
                  label: 'All ' + RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
                  onClick: navigateTo(
                    `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}`
                  ),
                },
                {
                  label: 'Add ' + RESOURCE_TYPE_HUMAN_READABLE,
                  onClick: navigateTo(
                    `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/add`
                  ),
                },
              ],
            },
            {
              label: 'Edit',
              list: [],
            },
          ],
        },
      }),
    },
    {
      regex: `/projects/[0-9]+/environments/[0-9]+/${RESOURCE_TYPE_PLURAL}/[0-9]+/actions[/]?$`,
      generate: ({
        staticData: data,
        projectId,
        environmentId,
        resourceId,
        resourceName,
        navigate,
      }) => ({
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            ...data.sharedBreadcrumbs,
            {
              label: RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
              onClick: navigateTo(
                `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}`
              ),
              list: navigationModuleOptions(projectId, environmentId),
              badge: {
                icon: true,
                name: resourceTypeToIcon[RESOURCE_TYPE],
                backgroundColor: getColor(resourceTypeToColor[RESOURCE_TYPE]),
              },
            },
          ],
          subcrumbs: [
            {
              label: resourceName,
              link: {
                url: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${resourceId}`,
              },
              list: [
                {
                  label: 'All ' + RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
                  onClick: navigateTo(
                    `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}`
                  ),
                },
                {
                  label: 'Add ' + RESOURCE_TYPE_HUMAN_READABLE,
                  onClick: navigateTo(
                    `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/add`
                  ),
                },
              ],
            },
            {
              label: 'Actions',
              list: [],
            },
          ],
          submenuButtons:
            RESOURCE_TYPE_PLURAL === 'servers'
              ? [
                  {
                    label: 'target actions',
                    borderColor: getColor('purple.800'),
                    color: getColor('purple.800'),
                    buttonType: 'outlinedAuxiliary',
                    typeAction: SubMenuButtonType.NavigationLink,
                    url: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${resourceId}/actions/targets`,
                  },
                ]
              : undefined,
        },
      }),
    },
    {
      regex: `/projects/[0-9]+/environments/[0-9]+/${RESOURCE_TYPE_PLURAL}/[0-9]+/actions/targets[/]?$`,
      generate: ({
        staticData: data,
        projectId,
        environmentId,
        resourceId,
        resourceName,
        navigate,
      }) => ({
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            ...data.sharedBreadcrumbs,
            {
              label: RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
              onClick: navigateTo(
                `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}`
              ),
              list: navigationModuleOptions(projectId, environmentId),
              badge: {
                icon: true,
                name: resourceTypeToIcon[RESOURCE_TYPE],
                backgroundColor: getColor(resourceTypeToColor[RESOURCE_TYPE]),
              },
            },
          ],
          subcrumbs: [
            {
              label: resourceName,
              link: {
                url: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${resourceId}`,
              },
              list: [
                {
                  label: 'All ' + RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
                  onClick: navigateTo(
                    `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}`
                  ),
                },
                {
                  label: 'Add ' + RESOURCE_TYPE_HUMAN_READABLE,
                  onClick: navigateTo(
                    `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/add`
                  ),
                },
              ],
            },
            {
              label: 'Actions',
              list: [],
              link: {
                url: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${resourceId}/actions`,
              },
            },
            {
              label: 'Targets',
              list: [],
            },
          ],
        },
      }),
    },
    {
      regex: `/projects/[0-9]+/environments/[0-9]+/${RESOURCE_TYPE_PLURAL}/[0-9]+/deployments[/]?$`,
      generate: ({
        staticData: data,
        resourceName,
        projectId,
        environmentId,
        resourceId,
        navigate,
      }) => ({
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            ...data.sharedBreadcrumbs,
            {
              label: RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
              onClick: navigateTo(
                `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}`
              ),
              list: navigationModuleOptions(projectId, environmentId),
              badge: {
                icon: true,
                name: resourceTypeToIcon[RESOURCE_TYPE],
                backgroundColor: getColor(resourceTypeToColor[RESOURCE_TYPE]),
              },
            },
          ],
          subcrumbs: [
            {
              label: resourceName,
              link: {
                url: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${resourceId}`,
              },
              list: [
                {
                  label: 'All ' + RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
                  onClick: navigateTo(
                    `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}`
                  ),
                },
                {
                  label: 'Add ' + RESOURCE_TYPE_HUMAN_READABLE,
                  onClick: navigateTo(
                    `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/add`
                  ),
                },
              ],
            },
            {
              label: 'Deployments',
              list: [],
            },
          ],
        },
      }),
    },
    {
      regex: `/projects/[0-9]+/environments/[0-9]+/${RESOURCE_TYPE_PLURAL}/[0-9]+/remove[/]?$`,
      generate: ({
        staticData: data,
        projectId,
        environmentId,
        resourceId,
        resourceName,
        navigate,
      }) => ({
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            ...data.sharedBreadcrumbs,
            {
              label: RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
              onClick: navigateTo(
                `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}`
              ),
              list: navigationModuleOptions(projectId, environmentId),
              badge: {
                icon: true,
                name: resourceTypeToIcon[RESOURCE_TYPE],
                backgroundColor: getColor(resourceTypeToColor[RESOURCE_TYPE]),
              },
            },
          ],
          subcrumbs: [
            {
              label: resourceName,
              link: {
                url: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${resourceId}`,
              },
              list: [
                {
                  label: 'All ' + RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
                  onClick: navigateTo(
                    `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}`
                  ),
                },
                {
                  label: 'Add ' + RESOURCE_TYPE_HUMAN_READABLE,
                  onClick: navigateTo(
                    `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/add`
                  ),
                },
              ],
            },
            {
              label: 'Remove',
              list: [],
            },
          ],
        },
      }),
    },
    {
      regex: `/projects/[0-9]+/environments/[0-9]+/${RESOURCE_TYPE_PLURAL}/[0-9]+/[a-z-]+[/]?$`,
      generate: ({
        staticData: data,
        projectId,
        environmentId,
        resourceId,
        resourceName,
        resourceOperation,
        navigate,
      }) => ({
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            ...data.sharedBreadcrumbs,
            {
              label: RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
              onClick: navigateTo(
                `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}`
              ),
              list: navigationModuleOptions(projectId, environmentId),
              badge: {
                icon: true,
                name: resourceTypeToIcon[RESOURCE_TYPE],
                backgroundColor: getColor(resourceTypeToColor[RESOURCE_TYPE]),
              },
            },
          ],
          subcrumbs: [
            {
              label: resourceName,
              link: {
                url: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${resourceId}`,
              },
              list: [
                {
                  label: 'All ' + RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
                  onClick: navigateTo(
                    `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}`
                  ),
                },
                {
                  label: 'Add ' + RESOURCE_TYPE_HUMAN_READABLE,
                  onClick: navigateTo(
                    `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/add`
                  ),
                },
              ],
            },
            {
              label: resourceOperation,
              list: [],
            },
          ],
        },
      }),
    },
    ...resourceTypePluralToSettingsList[RESOURCE_TYPE_PLURAL].map(
      (settingNamePlural) =>
        [
          {
            regex: `/projects/[0-9]+/environments/[0-9]+/${RESOURCE_TYPE_PLURAL}/[0-9]+/${settingNamePlural}/add[/]?$`,
            generate: ({
              staticData: data,
              projectId,
              environmentId,
              resourceId,
              resourceName,
              navigate,
            }) => ({
              meta: {
                breadcrumbsStyle: data.breadcrumbsStyle,
                breadcrumbs: [
                  ...data.sharedBreadcrumbs,
                  {
                    label: RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
                    onClick: navigateTo(
                      `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}`
                    ),
                    list: navigationModuleOptions(projectId, environmentId),
                    badge: {
                      icon: true,
                      name: resourceTypeToIcon[RESOURCE_TYPE],
                      backgroundColor: getColor(
                        resourceTypeToColor[RESOURCE_TYPE]
                      ),
                    },
                  },
                ],
                subcrumbs: [
                  {
                    label: resourceName,
                    link: {
                      url: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${resourceId}`,
                    },
                    list: [
                      {
                        label: 'All ' + RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
                        onClick: navigateTo(
                          `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}`
                        ),
                      },
                      {
                        label: 'Add ' + RESOURCE_TYPE_HUMAN_READABLE,
                        onClick: navigateTo(
                          `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/add`
                        ),
                      },
                    ],
                  },
                  {
                    label:
                      resourceTypePluralToHumanReadablePlural[
                        settingNamePlural
                      ],
                    link: {
                      url: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${resourceId}#${settingNamePlural}`,
                    },
                    list: [],
                  },
                  {
                    label: 'Add',
                    list: [],
                  },
                ],
              },
            }),
          },
          {
            regex: `/projects/[0-9]+/environments/[0-9]+/${RESOURCE_TYPE_PLURAL}/[0-9]+/${settingNamePlural}/[0-9]+[/]?$`,
            generate: ({
              staticData: data,
              projectId,
              environmentId,
              resourceId,
              resourceName,
              settingNames,
              isPipelineAutoGenerated,
              navigate,
            }) => {
              // Extract parent resource ID from pathname
              // Example: /applications/789/pipelines/101 → parentResourceId = 789
              const ids = extractIdsFromPathname(
                data.pathname ?? location.pathname
              )
              const parentResourceId = ids[2] // [0]=projectId, [1]=envId, [2]=parentResourceId, [3]=settingId

              return {
                meta: {
                  breadcrumbsStyle: data.breadcrumbsStyle,
                  breadcrumbs: [
                    ...data.sharedBreadcrumbs,
                    {
                      label: RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
                      onClick: navigateTo(
                        `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}`
                      ),
                      list: navigationModuleOptions(projectId, environmentId),
                      badge: {
                        icon: true,
                        name: resourceTypeToIcon[RESOURCE_TYPE],
                        backgroundColor: getColor(
                          resourceTypeToColor[RESOURCE_TYPE]
                        ),
                      },
                    },
                  ],
                  subcrumbs: [
                    {
                      label: resourceName,
                      link: {
                        url: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${parentResourceId}`,
                      },
                      list: [
                        {
                          label: 'All ' + RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
                          onClick: navigateTo(
                            `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}`
                          ),
                        },
                        {
                          label: 'Add ' + RESOURCE_TYPE_HUMAN_READABLE,
                          onClick: navigateTo(
                            `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/add`
                          ),
                        },
                      ],
                    },
                    {
                      label:
                        settingNames[formatTextToSingular(settingNamePlural)],
                      list: [
                        {
                          label:
                            'All ' +
                            resourceTypePluralToHumanReadablePlural[
                              settingNamePlural
                            ].toLowerCase(),
                          onClick: navigateTo(
                            `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${parentResourceId}#${settingNamePlural}`
                          ),
                        },
                        {
                          label:
                            'Add ' +
                            formatResourceTypePluralToHumanReadable(
                              settingNamePlural
                            ).toLowerCase(),
                          onClick: navigateTo(
                            `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${parentResourceId}/${settingNamePlural}/add`
                          ),
                        },
                      ],
                    },
                  ],
                  submenu: {
                    deploy: true,
                    actions: true,
                    edit:
                      settingNamePlural === 'pipelines'
                        ? !isPipelineAutoGenerated
                        : true,
                    remove:
                      settingNamePlural === 'pipelines'
                        ? !isPipelineAutoGenerated
                        : true,
                  },
                },
              }
            },
          },
          {
            regex: `/projects/[0-9]+/environments/[0-9]+/${RESOURCE_TYPE_PLURAL}/[0-9]+/${settingNamePlural}/[0-9]+/actions[/]?$`,
            generate: ({
              staticData: data,
              projectId,
              environmentId,
              resourceId,
              resourceName,
              settingNames,
              navigate,
            }) => {
              // Extract parent resource ID and setting ID from pathname
              const ids = extractIdsFromPathname(
                data.pathname ?? location.pathname
              )
              const parentResourceId = ids[2]
              const settingId = ids[3]

              return {
                meta: {
                  breadcrumbsStyle: data.breadcrumbsStyle,
                  breadcrumbs: [
                    ...data.sharedBreadcrumbs,
                    {
                      label: RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
                      onClick: navigateTo(
                        `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}`
                      ),
                      list: navigationModuleOptions(projectId, environmentId),
                      badge: {
                        icon: true,
                        name: resourceTypeToIcon[RESOURCE_TYPE],
                        backgroundColor: getColor(
                          resourceTypeToColor[RESOURCE_TYPE]
                        ),
                      },
                    },
                  ],
                  subcrumbs: [
                    {
                      label: resourceName,
                      link: {
                        url: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${parentResourceId}`,
                      },
                      list: [
                        {
                          label: 'All ' + RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
                          onClick: navigateTo(
                            `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}`
                          ),
                        },
                        {
                          label: 'Add ' + RESOURCE_TYPE_HUMAN_READABLE,
                          onClick: navigateTo(
                            `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/add`
                          ),
                        },
                      ],
                    },
                    {
                      label:
                        settingNames[formatTextToSingular(settingNamePlural)],
                      link: {
                        url: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${parentResourceId}/${settingNamePlural}/${settingId}`,
                      },
                      list: [
                        {
                          label:
                            'All ' +
                            resourceTypePluralToHumanReadablePlural[
                              settingNamePlural
                            ].toLowerCase(),
                          onClick: navigateTo(
                            `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${parentResourceId}#${settingNamePlural}`
                          ),
                        },
                        {
                          label:
                            'Add ' +
                            formatResourceTypePluralToHumanReadable(
                              settingNamePlural
                            ).toLowerCase(),
                          onClick: navigateTo(
                            `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${parentResourceId}/${settingNamePlural}/add`
                          ),
                        },
                      ],
                    },
                    {
                      label: 'Actions',
                      list: [],
                    },
                  ],
                },
              }
            },
          },
          {
            regex: `/projects/[0-9]+/environments/[0-9]+/${RESOURCE_TYPE_PLURAL}/[0-9]+/${settingNamePlural}/[0-9]+/edit[/]?$`,
            generate: ({
              staticData: data,
              projectId,
              environmentId,
              resourceId,
              resourceName,
              settingNames,
              navigate,
            }) => {
              // Extract parent resource ID and setting ID from pathname
              const ids = extractIdsFromPathname(
                data.pathname ?? location.pathname
              )
              const parentResourceId = ids[2]
              const settingId = ids[3]

              return {
                meta: {
                  breadcrumbsStyle: data.breadcrumbsStyle,
                  breadcrumbs: [
                    ...data.sharedBreadcrumbs,
                    {
                      label: RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
                      onClick: navigateTo(
                        `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}`
                      ),
                      list: navigationModuleOptions(projectId, environmentId),
                      badge: {
                        icon: true,
                        name: resourceTypeToIcon[RESOURCE_TYPE],
                        backgroundColor: getColor(
                          resourceTypeToColor[RESOURCE_TYPE]
                        ),
                      },
                    },
                  ],
                  subcrumbs: [
                    {
                      label: resourceName,
                      link: {
                        url: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${parentResourceId}`,
                      },
                      list: [
                        {
                          label: 'All ' + RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
                          onClick: navigateTo(
                            `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}`
                          ),
                        },
                        {
                          label: 'Add ' + RESOURCE_TYPE_HUMAN_READABLE,
                          onClick: navigateTo(
                            `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/add`
                          ),
                        },
                      ],
                    },
                    {
                      label:
                        settingNames[formatTextToSingular(settingNamePlural)],
                      link: {
                        url: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${parentResourceId}/${settingNamePlural}/${settingId}`,
                      },
                      list: [
                        {
                          label:
                            'All ' +
                            resourceTypePluralToHumanReadablePlural[
                              settingNamePlural
                            ].toLowerCase(),
                          onClick: navigateTo(
                            `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${parentResourceId}#${settingNamePlural}`
                          ),
                        },
                        {
                          label:
                            'Add ' +
                            formatResourceTypePluralToHumanReadable(
                              settingNamePlural
                            ).toLowerCase(),
                          onClick: navigateTo(
                            `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${parentResourceId}/${settingNamePlural}/add`
                          ),
                        },
                      ],
                    },
                    {
                      label: 'Edit',
                      list: [],
                    },
                  ],
                },
              }
            },
          },
          {
            regex: `/projects/[0-9]+/environments/[0-9]+/${RESOURCE_TYPE_PLURAL}/[0-9]+/${settingNamePlural}/[0-9]+/remove[/]?$`,
            generate: ({
              staticData: data,
              projectId,
              environmentId,
              resourceId,
              resourceName,
              settingNames,
              navigate,
            }) => {
              // Extract parent resource ID and setting ID from pathname
              const ids = extractIdsFromPathname(
                data.pathname ?? location.pathname
              )
              const parentResourceId = ids[2]
              const settingId = ids[3]

              return {
                meta: {
                  breadcrumbsStyle: data.breadcrumbsStyle,
                  breadcrumbs: [
                    ...data.sharedBreadcrumbs,
                    {
                      label: RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
                      onClick: navigateTo(
                        `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}`
                      ),
                      list: navigationModuleOptions(projectId, environmentId),
                      badge: {
                        icon: true,
                        name: resourceTypeToIcon[RESOURCE_TYPE],
                        backgroundColor: getColor(
                          resourceTypeToColor[RESOURCE_TYPE]
                        ),
                      },
                    },
                  ],
                  subcrumbs: [
                    {
                      label: resourceName,
                      link: {
                        url: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${parentResourceId}`,
                      },
                      list: [
                        {
                          label: 'All ' + RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
                          onClick: navigateTo(
                            `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}`
                          ),
                        },
                        {
                          label: 'Add ' + RESOURCE_TYPE_HUMAN_READABLE,
                          onClick: navigateTo(
                            `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/add`
                          ),
                        },
                      ],
                    },
                    {
                      label:
                        settingNames[formatTextToSingular(settingNamePlural)],
                      link: {
                        url: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${parentResourceId}/${settingNamePlural}/${settingId}`,
                      },
                      list: [
                        {
                          label:
                            'All ' +
                            resourceTypePluralToHumanReadablePlural[
                              settingNamePlural
                            ].toLowerCase(),
                          onClick: navigateTo(
                            `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${parentResourceId}#${settingNamePlural}`
                          ),
                        },
                        {
                          label:
                            'Add ' +
                            formatResourceTypePluralToHumanReadable(
                              settingNamePlural
                            ).toLowerCase(),
                          onClick: navigateTo(
                            `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${parentResourceId}/${settingNamePlural}/add`
                          ),
                        },
                      ],
                    },
                    {
                      label: 'Remove',
                      list: [],
                    },
                  ],
                },
              }
            },
          },
        ] satisfies BreadcrumbGenerator[]
    ).reduce(
      (breadcrumbs, current) => [
        ...breadcrumbs,
        ...current,
      ],
      [] as BreadcrumbGenerator[]
    ),
    {
      regex: `/projects/[0-9]+/environments/[0-9]+/${RESOURCE_TYPE_PLURAL}/[0-9]+/pipelines/[0-9]+/steps/add[/]?$`,
      generate: ({
        staticData: data,
        projectId,
        environmentId,
        resourceId,
        resourceName,
        settingNames,
        navigate,
      }) => {
        // Extract parent resource ID and pipeline ID from pathname
        // Example: /applications/789/pipelines/101/steps/add
        const ids = extractIdsFromPathname(data.pathname ?? location.pathname)
        const parentResourceId = ids[2] // Application/Server/etc ID
        const pipelineId = ids[3]

        return {
          meta: {
            breadcrumbsStyle: data.breadcrumbsStyle,
            breadcrumbs: [
              ...data.sharedBreadcrumbs,
              {
                label: RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
                onClick: navigateTo(
                  `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}`
                ),
                list: navigationModuleOptions(projectId, environmentId),
                badge: {
                  icon: true,
                  name: resourceTypeToIcon[RESOURCE_TYPE],
                  backgroundColor: getColor(resourceTypeToColor[RESOURCE_TYPE]),
                },
              },
            ],
            subcrumbs: [
              {
                label: resourceName,
                link: {
                  url: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${parentResourceId}`,
                },
                list: [
                  {
                    label: 'All ' + RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
                    onClick: navigateTo(
                      `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}`
                    ),
                  },
                  {
                    label: 'Add ' + RESOURCE_TYPE_HUMAN_READABLE,
                    onClick: navigateTo(
                      `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/add`
                    ),
                  },
                ],
              },
              {
                label: settingNames['pipeline'],
                link: {
                  url: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${parentResourceId}/pipelines/${pipelineId}`,
                },
                list: [
                  {
                    label:
                      'All ' +
                      resourceTypePluralToHumanReadablePlural['pipelines'],
                    onClick: navigateTo(
                      `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${parentResourceId}#pipelines`
                    ),
                  },
                  {
                    label:
                      'Add ' +
                      formatTextToSingular(
                        resourceTypePluralToHumanReadablePlural['pipelines']
                      ),
                    onClick: navigateTo(
                      `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${parentResourceId}/pipelines/add`
                    ),
                  },
                ],
              },
              {
                label: 'Steps',
                link: {
                  url: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${parentResourceId}/pipelines/${pipelineId}#steps`,
                },
                list: [],
              },
              {
                label: 'Add',
                list: [],
              },
            ],
          },
        }
      },
    },
    {
      regex: `/projects/[0-9]+/environments/[0-9]+/${RESOURCE_TYPE_PLURAL}/[0-9]+/pipelines/[0-9]+/steps/[0-9]+[/]?$`,
      generate: ({
        staticData: data,
        projectId,
        environmentId,
        resourceName,
        settingNames,
        isPipelineStepAutoGenerated,
        navigate,
      }) => ({
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            ...data.sharedBreadcrumbs,
            {
              label: RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
              onClick: navigateTo(
                joinPaths([
                  (data.pathname ??
                    location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/pipelines/:id/steps/[0-9]+',
                  '../../../../..',
                ])
              ),
              list: navigationModuleOptions(projectId, environmentId),
              badge: {
                icon: true,
                name: resourceTypeToIcon[RESOURCE_TYPE],
                backgroundColor: getColor(resourceTypeToColor[RESOURCE_TYPE]),
              },
            },
          ],
          subcrumbs: [
            {
              label: resourceName,
              link: {
                url: joinPaths([
                  (data.pathname ??
                    location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/pipelines/:id/steps/[0-9]+',
                  '../../../..',
                ]),
              },
              list: [
                {
                  label: 'All ' + RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
                  onClick: navigateTo(
                    joinPaths([
                      (data.pathname ??
                        location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/pipelines/:id/steps/[0-9]+',
                      '../../../../..',
                    ])
                  ),
                },
                {
                  label: 'Add ' + RESOURCE_TYPE_HUMAN_READABLE,
                  onClick: navigateTo(
                    joinPaths([
                      (data.pathname ??
                        location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/pipelines/:id/steps/[0-9]+',
                      '../../../../..',
                      'add',
                    ])
                  ),
                },
              ],
            },
            {
              label: settingNames['pipeline'],
              link: {
                url: joinPaths([
                  (data.pathname ??
                    location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/pipelines/:id/steps/[0-9]+',
                  '../..',
                ]),
              },
              list: [
                {
                  label:
                    'All ' +
                    resourceTypePluralToHumanReadablePlural['pipelines'],
                  onClick: navigateTo(
                    joinPaths([
                      (data.pathname ??
                        location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/pipelines/:id/steps/[0-9]+',
                      '../../../..',
                      `#pipelines`,
                    ])
                  ),
                },
                {
                  label:
                    'Add ' +
                    formatTextToSingular(
                      resourceTypePluralToHumanReadablePlural['pipelines']
                    ),
                  onClick: navigateTo(
                    joinPaths([
                      (data.pathname ??
                        location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/pipelines/:id/steps/[0-9]+',
                      '../../..',
                      'add',
                    ])
                  ),
                },
              ],
            },
            {
              label: settingNames['step'],
              list: [
                {
                  label: 'All ' + label.steps,
                  onClick: navigateTo(
                    joinPaths([
                      (data.pathname ??
                        location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/pipelines/:id/steps/[0-9]+',
                      '../../',
                      '#steps',
                    ])
                  ),
                },
                {
                  label: 'Add ' + label.step,
                  onClick: navigateTo(
                    joinPaths([
                      (data.pathname ??
                        location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/pipelines/:id/steps/[0-9]+',
                      '../',
                      'add',
                    ])
                  ),
                },
              ],
            },
          ],
          submenu: {
            deploy: true,
            edit: !isPipelineStepAutoGenerated,
            remove: !isPipelineStepAutoGenerated,
          },
        },
      }),
    },
    {
      regex: `/projects/[0-9]+/environments/[0-9]+/${RESOURCE_TYPE_PLURAL}/[0-9]+/pipelines/[0-9]+/steps/[0-9]+/edit[/]?$`,
      generate: ({
        staticData: data,
        projectId,
        environmentId,
        resourceName,
        settingNames,
        navigate,
      }) => ({
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            ...data.sharedBreadcrumbs,
            {
              label: RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
              onClick: navigateTo(
                joinPaths([
                  (data.pathname ??
                    location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/pipelines/:id/steps/:id/edit',
                  '../../../../../..',
                ])
              ),
              list: navigationModuleOptions(projectId, environmentId),
              badge: {
                icon: true,
                name: resourceTypeToIcon[RESOURCE_TYPE],
                backgroundColor: getColor(resourceTypeToColor[RESOURCE_TYPE]),
              },
            },
          ],
          subcrumbs: [
            {
              label: resourceName,
              link: {
                url: joinPaths([
                  (data.pathname ??
                    location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/pipelines/:id/steps/:id/edit',
                  '../../../../..',
                ]),
              },
              list: [
                {
                  label: 'All ' + RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
                  onClick: navigateTo(
                    joinPaths([
                      (data.pathname ??
                        location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/pipelines/:id/steps/:id/edit',
                      '../../../../../..',
                    ])
                  ),
                },
                {
                  label: 'Add ' + RESOURCE_TYPE_HUMAN_READABLE,
                  onClick: navigateTo(
                    joinPaths([
                      (data.pathname ??
                        location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/pipelines/:id/steps/:id/edit',
                      '../../../../../..',
                      'add',
                    ])
                  ),
                },
              ],
            },
            {
              label: settingNames['pipeline'],
              link: {
                url: joinPaths([
                  (data.pathname ??
                    location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/pipelines/:id/steps/:id/edit',
                  '../../..',
                ]),
              },
              list: [
                {
                  label:
                    'All ' +
                    resourceTypePluralToHumanReadablePlural['pipelines'],
                  onClick: navigateTo(
                    joinPaths([
                      (data.pathname ??
                        location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/pipelines/:id/steps/:id/edit',
                      '../../../../..',
                      `#pipelines`,
                    ])
                  ),
                },
                {
                  label:
                    'Add ' +
                    formatTextToSingular(
                      resourceTypePluralToHumanReadablePlural['pipelines']
                    ),
                  onClick: navigateTo(
                    joinPaths([
                      (data.pathname ??
                        location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/pipelines/:id/steps/:id/edit',
                      '../../../..',
                      'add',
                    ])
                  ),
                },
              ],
            },
            {
              label: settingNames['step'],
              link: {
                url: joinPaths([
                  (data.pathname ??
                    location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/pipelines/:id/steps/:id/edit',
                  '../',
                ]),
              },
              list: [
                {
                  label: 'All ' + label.steps,
                  onClick: navigateTo(
                    joinPaths([
                      (data.pathname ??
                        location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/pipelines/:id/steps/:id/edit',
                      '../../../',
                      '#steps',
                    ])
                  ),
                },
                {
                  label: 'Add ' + label.step,
                  onClick: navigateTo(
                    joinPaths([
                      (data.pathname ??
                        location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/pipelines/:id/steps/:id/edit',
                      '../../',
                      'add',
                    ])
                  ),
                },
              ],
            },
            {
              label: 'Edit',
              list: [],
            },
          ],
        },
      }),
    },
    {
      regex: `/projects/[0-9]+/environments/[0-9]+/${RESOURCE_TYPE_PLURAL}/[0-9]+/pipelines/[0-9]+/steps/[0-9]+/remove[/]?$`,
      generate: ({
        staticData: data,
        projectId,
        environmentId,
        resourceName,
        settingNames,
        navigate,
      }) => ({
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            ...data.sharedBreadcrumbs,
            {
              label: RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
              onClick: navigateTo(
                joinPaths([
                  (data.pathname ??
                    location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/pipelines/:id/steps/[0-9]+/remove',
                  '../../../../../..',
                ])
              ),
              list: navigationModuleOptions(projectId, environmentId),
              badge: {
                icon: true,
                name: resourceTypeToIcon[RESOURCE_TYPE],
                backgroundColor: getColor(resourceTypeToColor[RESOURCE_TYPE]),
              },
            },
          ],
          subcrumbs: [
            {
              label: resourceName,
              link: {
                url: joinPaths([
                  (data.pathname ??
                    location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/pipelines/:id/steps/[0-9]+/remove',
                  '../../../../..',
                ]),
              },
              list: [
                {
                  label: 'All ' + RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
                  onClick: navigateTo(
                    joinPaths([
                      (data.pathname ??
                        location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/pipelines/:id/steps/[0-9]+/remove',
                      '../../../../../..',
                    ])
                  ),
                },
                {
                  label: 'Add ' + RESOURCE_TYPE_HUMAN_READABLE,
                  onClick: navigateTo(
                    joinPaths([
                      (data.pathname ??
                        location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/pipelines/:id/steps/[0-9]+/remove',
                      '../../../../../..',
                      'add',
                    ])
                  ),
                },
              ],
            },
            {
              label: settingNames['pipeline'],
              link: {
                url: joinPaths([
                  (data.pathname ??
                    location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/pipelines/:id/steps/[0-9]+/remove',
                  '../../..',
                ]),
              },
              list: [
                {
                  label:
                    'All ' +
                    resourceTypePluralToHumanReadablePlural['pipelines'],
                  onClick: navigateTo(
                    joinPaths([
                      (data.pathname ??
                        location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/pipelines/:id/steps/[0-9]+/remove',
                      '../../../../..',
                      `#pipelines`,
                    ])
                  ),
                },
                {
                  label:
                    'Add ' +
                    formatTextToSingular(
                      resourceTypePluralToHumanReadablePlural['pipelines']
                    ),
                  onClick: navigateTo(
                    joinPaths([
                      (data.pathname ??
                        location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/pipelines/:id/steps/[0-9]+/remove',
                      '../../../..',
                      'add',
                    ])
                  ),
                },
              ],
            },
            {
              label: settingNames['step'],
              link: {
                url: joinPaths([
                  (data.pathname ??
                    location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/pipelines/:id/steps/[0-9]+/remove',
                  '../',
                ]),
              },
              list: [
                {
                  label: 'All ' + label.steps,
                  onClick: navigateTo(
                    joinPaths([
                      (data.pathname ??
                        location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/pipelines/:id/steps/[0-9]+/remove',
                      '../../..',
                      '#steps',
                    ])
                  ),
                },
                {
                  label: 'Add ' + label.step,
                  onClick: navigateTo(
                    joinPaths([
                      (data.pathname ??
                        location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/pipelines/:id/steps/[0-9]+/remove',
                      '../../',
                      'add',
                    ])
                  ),
                },
              ],
            },
            {
              label: 'Remove',
              list: [],
            },
          ],
        },
      }),
    },
    {
      regex: `/projects/[0-9]+/environments/[0-9]+/${RESOURCE_TYPE_PLURAL}/[0-9]+/linked-resources/link/[a-z-]+[/]?$`,
      generate: ({
        staticData: data,
        projectId,
        environmentId,
        resourceName,
        navigate,
      }) => ({
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            ...data.sharedBreadcrumbs,
            {
              label: RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
              onClick: navigateTo(
                joinPaths([
                  (data.pathname ??
                    location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/linked-resources/link/:resourceToLink',
                  '../../../..',
                ])
              ),
              list: navigationModuleOptions(projectId, environmentId),
              badge: {
                icon: true,
                name: resourceTypeToIcon[RESOURCE_TYPE],
                backgroundColor: getColor(resourceTypeToColor[RESOURCE_TYPE]),
              },
            },
          ],
          subcrumbs: [
            {
              label: resourceName,
              link: {
                url: joinPaths([
                  (data.pathname ??
                    location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/linked-resources/link/:resourceToLink',
                  '../../..',
                ]),
              },
              list: [
                {
                  label: 'All ' + RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
                  onClick: navigateTo(
                    joinPaths([
                      (data.pathname ??
                        location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/linked-resources/link/:resourceToLink',
                      '../../../..',
                    ])
                  ),
                },
                {
                  label: 'Add ' + RESOURCE_TYPE_HUMAN_READABLE,
                  onClick: navigateTo(
                    joinPaths([
                      (data.pathname ??
                        location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/linked-resources/link/:resourceToLink',
                      '../../../..',
                      'add',
                    ])
                  ),
                },
              ],
            },
            {
              label: getLinkedResourceLabel(),
              link: {
                url: joinPaths([
                  (data.pathname ??
                    location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/linked-resources/link/:resourceToLink',
                  '../../..',
                  `#${getResourceTypeToBeLinked() ?? 'details'}`,
                ]),
              },
              list: [],
            },
            {
              label: 'Link',
              list: [],
            },
          ],
        },
      }),
    },
    {
      regex: `/projects/[0-9]+/environments/[0-9]+/${RESOURCE_TYPE_PLURAL}/[0-9]+/linked-resources/[a-z-]+/[0-9]+/unlink[/]?$`,
      generate: ({
        staticData: data,
        projectId,
        environmentId,
        resourceName,
        navigate,
      }) => ({
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            ...data.sharedBreadcrumbs,
            {
              label: RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
              onClick: navigateTo(
                joinPaths([
                  (data.pathname ??
                    location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/linked-resources/:resourceType/:id/unlink',
                  '../../../../..',
                ])
              ),
              list: navigationModuleOptions(projectId, environmentId),
              badge: {
                icon: true,
                name: resourceTypeToIcon[RESOURCE_TYPE],
                backgroundColor: getColor(resourceTypeToColor[RESOURCE_TYPE]),
              },
            },
          ],
          subcrumbs: [
            {
              label: resourceName,
              link: {
                url: joinPaths([
                  (data.pathname ??
                    location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/linked-resources/:resourceType/:id/unlink',
                  '../../../..',
                ]),
              },
              list: [
                {
                  label: 'All ' + RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
                  onClick: navigateTo(
                    joinPaths([
                      (data.pathname ??
                        location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/linked-resources/:resourceType/:id/unlink',
                      '../../../../..',
                    ])
                  ),
                },
                {
                  label: 'Add ' + RESOURCE_TYPE_HUMAN_READABLE,
                  onClick: navigateTo(
                    joinPaths([
                      (data.pathname ??
                        location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/linked-resources/:resourceType/:id/unlink',
                      '../../../../..',
                      'add',
                    ])
                  ),
                },
              ],
            },
            {
              label: getLinkedResourceLabel(),
              link: {
                url: joinPaths([
                  (data.pathname ??
                    location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/linked-resources/:resourceType/:id/unlink',
                  '../../../..',
                  `#${getResourceTypeToBeLinked() ?? 'details'}`,
                ]),
              },
              list: [],
            },
            {
              label: 'Unlink',
              list: [],
            },
          ],
        },
      }),
    },
  ] as const
}

export { createBreadcrumbForResourceType }
