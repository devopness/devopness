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
  navigateTo,
  navigationModuleOptions,
} from 'src/hooks/breadcrumb'
import { joinPaths } from 'src/utils/joinPaths'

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
      generate: ({ staticData: data, projectId, environmentId }) => ({
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            ...data.sharedBreadcrumbs,
            {
              label: RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
              onClick: () => {},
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
      generate: ({ staticData: data, projectId, environmentId }) => ({
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            ...data.sharedBreadcrumbs,
            {
              label: RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
              onClick: navigateTo(
                joinPaths([
                  (data.pathname ??
                    location.pathname) as '/projects/:id/environments/:id/:resourceType/add',
                  '../',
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
              label: 'All ' + RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
              list: [],
              link: {
                url: joinPaths([
                  (data.pathname ??
                    location.pathname) as '/projects/:id/environments/:id/:resourceType/add',
                  '../',
                ]),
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
      generate: ({ staticData: data, projectId, environmentId }) => ({
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            ...data.sharedBreadcrumbs,
            {
              label: RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
              onClick: navigateTo(
                joinPaths([
                  (data.pathname ??
                    location.pathname) as '/projects/:id/environments/:id/:resourceType/actions',
                  '../',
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
              label: 'All ' + RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
              list: [],
              link: {
                url: joinPaths([
                  (data.pathname ??
                    location.pathname) as '/projects/:id/environments/:id/:resourceType/actions',
                  '../',
                ]),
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
        resourceName,
        supportedOperations,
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
                    location.pathname) as '/projects/:id/environments/:id/:resourceType/:id',
                  '../',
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
              list: [
                {
                  label: 'All ' + RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
                  onClick: navigateTo(
                    joinPaths([
                      (data.pathname ??
                        location.pathname) as '/projects/:id/environments/:id/:resourceType/:id',
                      '../',
                    ])
                  ),
                },
                {
                  label: 'Add ' + RESOURCE_TYPE_HUMAN_READABLE,
                  onClick: navigateTo(
                    joinPaths([
                      (data.pathname ??
                        location.pathname) as '/projects/:id/environments/:id/:resourceType/:id',
                      '../',
                      'add',
                    ])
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
                    url: joinPaths([
                      (data.pathname ??
                        location.pathname) as '/projects/:id/environments/:id/:resourceType/:id',
                      'deployments',
                    ]),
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
                    location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/edit',
                  '../..',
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
                    location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/edit',
                  '../',
                ]),
              },
              list: [
                {
                  label: 'All ' + RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
                  onClick: navigateTo(
                    joinPaths([
                      (data.pathname ??
                        location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/edit',
                      '../..',
                    ])
                  ),
                },
                {
                  label: 'Add ' + RESOURCE_TYPE_HUMAN_READABLE,
                  onClick: navigateTo(
                    joinPaths([
                      (data.pathname ??
                        location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/edit',
                      '../..',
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
      regex: `/projects/[0-9]+/environments/[0-9]+/${RESOURCE_TYPE_PLURAL}/[0-9]+/actions[/]?$`,
      generate: ({
        staticData: data,
        projectId,
        environmentId,
        resourceName,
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
                    location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/actions',
                  '../..',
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
                    location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/actions',
                  '../',
                ]),
              },
              list: [
                {
                  label: 'All ' + RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
                  onClick: navigateTo(
                    joinPaths([
                      (data.pathname ??
                        location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/actions',
                      '../..',
                    ])
                  ),
                },
                {
                  label: 'Add ' + RESOURCE_TYPE_HUMAN_READABLE,
                  onClick: navigateTo(
                    joinPaths([
                      (data.pathname ??
                        location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/actions',
                      '../..',
                      'add',
                    ])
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
                    url: joinPaths([
                      (data.pathname ??
                        location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/actions',
                      'targets',
                    ]),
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
        resourceName,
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
                    location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/actions/targets',
                  '../../..',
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
                    location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/actions/targets',
                  '../..',
                ]),
              },
              list: [
                {
                  label: 'All ' + RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
                  onClick: navigateTo(
                    joinPaths([
                      (data.pathname ??
                        location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/actions/targets',
                      '../../..',
                    ])
                  ),
                },
                {
                  label: 'Add ' + RESOURCE_TYPE_HUMAN_READABLE,
                  onClick: navigateTo(
                    joinPaths([
                      (data.pathname ??
                        location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/actions/targets',
                      '../../..',
                      'add',
                    ])
                  ),
                },
              ],
            },
            {
              label: 'Actions',
              list: [],
              link: {
                url: joinPaths([
                  (data.pathname ??
                    location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/actions/targets',
                  '../',
                ]),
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
                    location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/deployments',
                  '../..',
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
                    location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/deployments',
                  '../',
                ]),
              },
              list: [
                {
                  label: 'All ' + RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
                  onClick: navigateTo(
                    joinPaths([
                      (data.pathname ??
                        location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/deployments',
                      '../..',
                    ])
                  ),
                },
                {
                  label: 'Add ' + RESOURCE_TYPE_HUMAN_READABLE,
                  onClick: navigateTo(
                    joinPaths([
                      (data.pathname ??
                        location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/deployments',
                      '../..',
                      'add',
                    ])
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
        resourceName,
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
                    location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/remove',
                  '../..',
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
                    location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/remove',
                  '../',
                ]),
              },
              list: [
                {
                  label: 'All ' + RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
                  onClick: navigateTo(
                    joinPaths([
                      (data.pathname ??
                        location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/remove',
                      '../..',
                    ])
                  ),
                },
                {
                  label: 'Add ' + RESOURCE_TYPE_HUMAN_READABLE,
                  onClick: navigateTo(
                    joinPaths([
                      (data.pathname ??
                        location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/remove',
                      '../..',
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
      regex: `/projects/[0-9]+/environments/[0-9]+/${RESOURCE_TYPE_PLURAL}/[0-9]+/[a-z-]+[/]?$`,
      generate: ({
        staticData: data,
        projectId,
        environmentId,
        resourceName,
        resourceOperation,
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
                    location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/[a-z-]+',
                  '../..',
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
                    location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/[a-z-]+',
                  '../',
                ]),
              },
              list: [
                {
                  label: 'All ' + RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
                  onClick: navigateTo(
                    joinPaths([
                      (data.pathname ??
                        location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/[a-z-]+',
                      '../..',
                    ])
                  ),
                },
                {
                  label: 'Add ' + RESOURCE_TYPE_HUMAN_READABLE,
                  onClick: navigateTo(
                    joinPaths([
                      (data.pathname ??
                        location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/[a-z-]+',
                      '../..',
                      'add',
                    ])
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
              resourceName,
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
                          location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/:settingType/add',
                        '../../..',
                      ])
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
                      url: joinPaths([
                        (data.pathname ??
                          location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/:settingType/add',
                        '../..',
                      ]),
                    },
                    list: [
                      {
                        label: 'All ' + RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
                        onClick: navigateTo(
                          joinPaths([
                            (data.pathname ??
                              location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/:settingType/add',
                            '../../..',
                          ])
                        ),
                      },
                      {
                        label: 'Add ' + RESOURCE_TYPE_HUMAN_READABLE,
                        onClick: navigateTo(
                          joinPaths([
                            (data.pathname ??
                              location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/:settingType/add',
                            '../../..',
                            'add',
                          ])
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
                      url: joinPaths([
                        (data.pathname ??
                          location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/:settingType/add',
                        '../..',
                        `#${settingNamePlural}`,
                      ]),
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
              resourceName,
              settingNames,
              isPipelineAutoGenerated,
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
                          location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/:settingType/:id',
                        '../../..',
                      ])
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
                      url: joinPaths([
                        (data.pathname ??
                          location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/:settingType/:id',
                        '../..',
                      ]),
                    },
                    list: [
                      {
                        label: 'All ' + RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
                        onClick: navigateTo(
                          joinPaths([
                            (data.pathname ??
                              location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/:settingType/:id',
                            '../../..',
                          ])
                        ),
                      },
                      {
                        label: 'Add ' + RESOURCE_TYPE_HUMAN_READABLE,
                        onClick: navigateTo(
                          joinPaths([
                            (data.pathname ??
                              location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/:settingType/:id',
                            '../../..',
                            'add',
                          ])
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
                          joinPaths([
                            (data.pathname ??
                              location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/:settingType/:id',
                            '../..',
                            `#${settingNamePlural}`,
                          ])
                        ),
                      },
                      {
                        label:
                          'Add ' +
                          formatResourceTypePluralToHumanReadable(
                            settingNamePlural
                          ).toLowerCase(),
                        onClick: navigateTo(
                          joinPaths([
                            (data.pathname ??
                              location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/:settingType/:id',
                            '../..',
                            settingNamePlural,
                            'add',
                          ])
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
            }),
          },
          {
            regex: `/projects/[0-9]+/environments/[0-9]+/${RESOURCE_TYPE_PLURAL}/[0-9]+/${settingNamePlural}/[0-9]+/actions[/]?$`,
            generate: ({
              staticData: data,
              projectId,
              environmentId,
              resourceName,
              settingNames,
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
                          location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/:settingType/:id/actions',
                        '../../../..',
                      ])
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
                      url: joinPaths([
                        (data.pathname ??
                          location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/:settingType/:id/actions',
                        '../../..',
                      ]),
                    },
                    list: [
                      {
                        label: 'All ' + RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
                        onClick: navigateTo(
                          joinPaths([
                            (data.pathname ??
                              location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/:settingType/:id/actions',
                            '../../../..',
                          ])
                        ),
                      },
                      {
                        label: 'Add ' + RESOURCE_TYPE_HUMAN_READABLE,
                        onClick: navigateTo(
                          joinPaths([
                            (data.pathname ??
                              location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/:settingType/:id/actions',
                            '../../../..',
                            'add',
                          ])
                        ),
                      },
                    ],
                  },
                  {
                    label:
                      settingNames[formatTextToSingular(settingNamePlural)],
                    link: {
                      url: joinPaths([
                        (data.pathname ??
                          location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/:settingType/:id/actions',
                        '../',
                      ]),
                    },
                    list: [
                      {
                        label:
                          'All ' +
                          resourceTypePluralToHumanReadablePlural[
                            settingNamePlural
                          ].toLowerCase(),
                        onClick: navigateTo(
                          joinPaths([
                            (data.pathname ??
                              location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/:settingType/:id/actions',
                            '../../..',
                            `#${settingNamePlural}`,
                          ])
                        ),
                      },
                      {
                        label:
                          'Add ' +
                          formatResourceTypePluralToHumanReadable(
                            settingNamePlural
                          ).toLowerCase(),
                        onClick: navigateTo(
                          joinPaths([
                            (data.pathname ??
                              location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/:settingType/:id/actions',
                            '../../..',
                            settingNamePlural,
                            'add',
                          ])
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
            }),
          },
          {
            regex: `/projects/[0-9]+/environments/[0-9]+/${RESOURCE_TYPE_PLURAL}/[0-9]+/${settingNamePlural}/[0-9]+/edit[/]?$`,
            generate: ({
              staticData: data,
              projectId,
              environmentId,
              resourceName,
              settingNames,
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
                          location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/:settingType/:id/edit',
                        '../../../..',
                      ])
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
                      url: joinPaths([
                        (data.pathname ??
                          location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/:settingType/:id/edit',
                        '../../..',
                      ]),
                    },
                    list: [
                      {
                        label: 'All ' + RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
                        onClick: navigateTo(
                          joinPaths([
                            (data.pathname ??
                              location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/:settingType/:id/edit',
                            '../../../..',
                          ])
                        ),
                      },
                      {
                        label: 'Add ' + RESOURCE_TYPE_HUMAN_READABLE,
                        onClick: navigateTo(
                          joinPaths([
                            (data.pathname ??
                              location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/:settingType/:id/edit',
                            '../../../..',
                            'add',
                          ])
                        ),
                      },
                    ],
                  },
                  {
                    label:
                      settingNames[formatTextToSingular(settingNamePlural)],
                    link: {
                      url: joinPaths([
                        (data.pathname ??
                          location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/:settingType/:id/edit',
                        '../',
                      ]),
                    },
                    list: [
                      {
                        label:
                          'All ' +
                          resourceTypePluralToHumanReadablePlural[
                            settingNamePlural
                          ].toLowerCase(),
                        onClick: navigateTo(
                          joinPaths([
                            (data.pathname ??
                              location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/:settingType/:id/edit',
                            '../../..',
                            `#${settingNamePlural}`,
                          ])
                        ),
                      },
                      {
                        label:
                          'Add ' +
                          formatResourceTypePluralToHumanReadable(
                            settingNamePlural
                          ).toLowerCase(),
                        onClick: navigateTo(
                          joinPaths([
                            (data.pathname ??
                              location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/:settingType/:id/edit',
                            '../../..',
                            settingNamePlural,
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
            regex: `/projects/[0-9]+/environments/[0-9]+/${RESOURCE_TYPE_PLURAL}/[0-9]+/${settingNamePlural}/[0-9]+/remove[/]?$`,
            generate: ({
              staticData: data,
              projectId,
              environmentId,
              resourceName,
              settingNames,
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
                          location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/:settingType/:id/remove',
                        '../../../..',
                      ])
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
                      url: joinPaths([
                        (data.pathname ??
                          location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/:settingType/:id/remove',
                        '../../..',
                      ]),
                    },
                    list: [
                      {
                        label: 'All ' + RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
                        onClick: navigateTo(
                          joinPaths([
                            (data.pathname ??
                              location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/:settingType/:id/remove',
                            '../../../..',
                          ])
                        ),
                      },
                      {
                        label: 'Add ' + RESOURCE_TYPE_HUMAN_READABLE,
                        onClick: navigateTo(
                          joinPaths([
                            (data.pathname ??
                              location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/:settingType/:id/remove',
                            '../../..',
                            'add',
                          ])
                        ),
                      },
                    ],
                  },
                  {
                    label:
                      settingNames[formatTextToSingular(settingNamePlural)],
                    link: {
                      url: joinPaths([
                        (data.pathname ??
                          location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/:settingType/:id/remove',
                        '../',
                      ]),
                    },
                    list: [
                      {
                        label:
                          'All ' +
                          resourceTypePluralToHumanReadablePlural[
                            settingNamePlural
                          ].toLowerCase(),
                        onClick: navigateTo(
                          joinPaths([
                            (data.pathname ??
                              location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/:settingType/:id/remove',
                            '../../..',
                            `#${settingNamePlural}`,
                          ])
                        ),
                      },
                      {
                        label:
                          'Add ' +
                          formatResourceTypePluralToHumanReadable(
                            settingNamePlural
                          ).toLowerCase(),
                        onClick: navigateTo(
                          joinPaths([
                            (data.pathname ??
                              location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/:settingType/:id/remove',
                            '../../..',
                            settingNamePlural,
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
        resourceName,
        settingNames,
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
                    location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/pipelines/:id/steps/add',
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
                    location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/pipelines/:id/steps/add',
                  '../../../..',
                ]),
              },
              list: [
                {
                  label: 'All ' + RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
                  onClick: navigateTo(
                    joinPaths([
                      (data.pathname ??
                        location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/pipelines/:id/steps/add',
                      '../../../../..',
                    ])
                  ),
                },
                {
                  label: 'Add ' + RESOURCE_TYPE_HUMAN_READABLE,
                  onClick: navigateTo(
                    joinPaths([
                      (data.pathname ??
                        location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/pipelines/:id/steps/add',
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
                    location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/pipelines/:id/steps/add',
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
                        location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/pipelines/:id/steps/add',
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
                        location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/pipelines/:id/steps/add',
                      '../../..',
                      'add',
                    ])
                  ),
                },
              ],
            },
            {
              label: 'Steps',
              link: {
                url: joinPaths([
                  (data.pathname ??
                    location.pathname) as '/projects/:id/environments/:id/:resourceType/:id/pipelines/:id/steps/add',
                  '../..',
                  '#steps',
                ]),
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
      regex: `/projects/[0-9]+/environments/[0-9]+/${RESOURCE_TYPE_PLURAL}/[0-9]+/pipelines/[0-9]+/steps/[0-9]+[/]?$`,
      generate: ({
        staticData: data,
        projectId,
        environmentId,
        resourceName,
        settingNames,
        isPipelineStepAutoGenerated,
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
