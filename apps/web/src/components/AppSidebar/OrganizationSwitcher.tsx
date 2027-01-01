import { useMemo } from 'react'
import type { DropdownOption } from '@devopness/ui-react'
import { Dropdown, IconComponent, Tooltip } from '@devopness/ui-react'
import { useNavigate } from '@tanstack/react-router'
import {
  resourceTypeToColor,
  resourceTypeToIcon,
} from 'src/constants/resourceTypes'
import { Analytics } from 'src/helpers/Analytics'
import { getColor } from 'src/helpers/theme'
import { useOrganizationContext } from 'src/hooks/useOrganizationContext'

import {
  OrganizationSwitcherChevron,
  OrganizationSwitcherLabel,
  OrganizationSwitcherRoot,
  OrganizationSwitcherTrigger,
} from './styled'

type OrganizationSwitcherProps = {
  collapsed: boolean
}

function OrganizationSwitcher({ collapsed }: OrganizationSwitcherProps) {
  const navigate = useNavigate()
  const {
    urlSlug,
    organization,
    organizations,
    isLoading,
    isLoadingOrganizations,
  } = useOrganizationContext()

  const organizationIcon = resourceTypeToIcon.organization
  const organizationColor = getColor(resourceTypeToColor.organization)

  const options: DropdownOption[] = useMemo(() => {
    const organizationOptions: DropdownOption[] = organizations.map((org) => ({
      label: org.name,
      isActive: org.url_slug === urlSlug,
      badge: {
        icon: true,
        name: organizationIcon,
        backgroundColor: organizationColor,
      },
      onClick: () => {
        Analytics.trackActionEvent('Organization Switched', {
          from_slug: urlSlug ?? '',
          to_slug: org.url_slug,
          source: 'sidebar',
        })
        navigate({
          to: '/@{$urlSlug}',
          params: { urlSlug: org.url_slug },
        })
      },
    }))

    return [
      ...organizationOptions,
      {
        label: 'View all organizations',
        brokenSequence: organizationOptions.length > 0,
        badge: {
          icon: true,
          name: organizationIcon,
          color: 'black',
        },
        onClick: () => navigate({ to: '/organizations' }),
      },
      {
        label: 'Add organization',
        badge: {
          icon: true,
          name: 'plus',
          color: 'black',
        },
        onClick: () => navigate({ to: '/organizations/add' }),
      },
    ]
  }, [navigate, organizationColor, organizationIcon, organizations, urlSlug])

  const triggerLabel = useMemo(() => {
    if (isLoading || isLoadingOrganizations) return 'Loading…'
    if (organization?.name) return organization.name
    return 'Select organization'
  }, [isLoading, isLoadingOrganizations, organization?.name])

  const isTriggerLoading = isLoading || isLoadingOrganizations

  const trigger = (
    <OrganizationSwitcherTrigger
      type="button"
      $collapsed={collapsed}
      disabled={isTriggerLoading}
      aria-label="Select organization"
      aria-haspopup="listbox"
    >
      {isTriggerLoading ? (
        <IconComponent
          name="loading"
          size={18}
        />
      ) : (
        <IconComponent
          name={organizationIcon}
          size={18}
        />
      )}
      <OrganizationSwitcherLabel $collapsed={collapsed}>
        {triggerLabel}
      </OrganizationSwitcherLabel>
      <OrganizationSwitcherChevron $collapsed={collapsed}>
        <IconComponent
          name="arrowDown"
          size={16}
        />
      </OrganizationSwitcherChevron>
    </OrganizationSwitcherTrigger>
  )

  return (
    <OrganizationSwitcherRoot>
      <Tooltip title={collapsed ? 'Select organization' : ''}>
        <span>
          <Dropdown
            id="sidebar-organization-switcher"
            anchorType="content"
            options={options}
            header="Recent organizations"
            content={trigger}
            transformOrigin={{
              vertical: 'top',
              horizontal: 'left',
            }}
            anchorOrigin={{
              vertical: 'bottom',
              horizontal: 'left',
            }}
            aria-label="Select organization"
            popoverProps={{
              slotProps: {
                paper: {
                  style: {
                    minWidth: '220px',
                    boxShadow: '0 6px 20px rgba(0,0,0,0.12)',
                  },
                },
              },
            }}
          />
        </span>
      </Tooltip>
    </OrganizationSwitcherRoot>
  )
}

export default OrganizationSwitcher
