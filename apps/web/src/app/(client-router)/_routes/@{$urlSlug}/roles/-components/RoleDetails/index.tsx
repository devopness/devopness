import { TabTableWrapper } from '@components/Resources/Details/styled'
import type { SdkModels } from '@devopness/sdk-js'
import { Tabs } from '@devopness/ui-react'
import { useStaticPermissions } from '@hooks/static'
import type { Details } from 'src/components/ViewDetails'
import { ViewDetails } from 'src/components/ViewDetails'
import Loading from 'src/components/ViewDetails/Loading'
import { EMPTY_CONTENT } from 'src/constants/content'
import useRole from 'src/services/hooks/role'
import { formatDateTime } from 'src/utils/timeFormatters'
import { isDefined } from 'src/utils/type-guards'

import { RoleDetailsPermissions } from './Permissions'

interface RoleDetailsProps {
  roleId: number
}

function RoleDetails({ roleId }: RoleDetailsProps) {
  const { data: role, isLoading: isLoadingRole } = useRole(roleId)
  const { data: staticPermissions, isLoading: isLoadingPermissions } =
    useStaticPermissions()

  const formatDetailsToComponent = (
    role: SdkModels.Role | undefined
  ): Details[] => {
    if (!role) return []

    const detailsToComponent: Details[] = [
      {
        label: 'Role',
        items: [
          {
            label: 'Name',
            value: role.name,
          },
          {
            label: 'Description',
            value: role.description ?? EMPTY_CONTENT,
          },
        ],
      },
      {
        label: '',
        items: [
          {
            label: 'Created at',
            value: formatDateTime(role.created_at),
          },
          {
            label: 'Updated at',
            value: formatDateTime(role.updated_at),
          },
          {
            label: 'Created By',
            value: role.created_by_user?.name,
          },
        ],
      },
    ]

    return detailsToComponent
  }

  const tabsData = [
    {
      tabId: 'details',
      label: 'Details',
      component: (
        <TabTableWrapper>
          <ViewDetails data={formatDetailsToComponent(role)} />
        </TabTableWrapper>
      ),
    },
    {
      tabId: 'permissions',
      label: 'Permissions',
      component: (
        <TabTableWrapper>
          {role && staticPermissions && (
            <RoleDetailsPermissions
              role={role}
              staticPermissions={staticPermissions}
            />
          )}
        </TabTableWrapper>
      ),
    },
  ]

  const tabAnchor = window.location.hash.slice(1)
  const tabAnchorIndex = Math.max(
    tabsData.findIndex(({ tabId }) => tabId === tabAnchor),
    0
  )

  if (isLoadingRole || isLoadingPermissions || !role || !staticPermissions) {
    return <Loading />
  }

  return (
    <Tabs
      data={tabsData}
      currentTabIndex={tabAnchorIndex}
      onTabClick={({ index }) => {
        const tabData = tabsData.at(index)
        if (!isDefined(tabData)) return
        window.location.hash = `#${tabData.tabId}`
      }}
    />
  )
}

export { RoleDetails }
