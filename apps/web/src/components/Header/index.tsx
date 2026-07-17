import { Button, Tooltip } from '@devopness/ui-react'
import { useLocation, useNavigate } from '@tanstack/react-router'
import iconLoader from 'src/helpers/iconLoader'

import Avatar from '../../router/wrappers/RouterNavigate/Avatar'
import type { BreadCrumbOption } from '../BreadCrumbs'
import { NotificationsPopover } from '../Notifications/NotificationsPopover'
import { Container, ContainerTitle, ContentBadge, HeaderTitle } from './styled'

type HeaderProps = {
  currentCrumb?: BreadCrumbOption
  colorTheme: string
}

export default function Header({ currentCrumb, colorTheme }: HeaderProps) {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const validatedColor = colorTheme === '#dfe6ff' ? 'black' : colorTheme

  // Fallback values
  const label = currentCrumb?.label || 'Devopness'
  const iconName = currentCrumb?.badge?.icon
    ? currentCrumb?.badge.name
    : undefined
  const badgeBgColor = currentCrumb?.badge?.icon
    ? currentCrumb?.badge?.backgroundColor
    : '#ccc'
  const hasIcon = Boolean(iconName)
  const DEVOPNESS_WEB_APP_HOMEPAGE = import.meta.env
    .VITE_DEVOPNESS_WEB_APP_HOMEPAGE
  const isHomepage = pathname === DEVOPNESS_WEB_APP_HOMEPAGE

  return (
    <Container>
      {!isHomepage && (
        <Button
          buttonType="borderless"
          iconSize={32}
          icon="arrowLeft"
          noIconMargin
          noPadding
          onClick={() => navigate({ to: '..' })}
          color={validatedColor}
        />
      )}
      <ContainerTitle>
        {hasIcon && (
          <ContentBadge
            id="content-icon"
            className="content-icon"
            $badgeBgColor={badgeBgColor}
          >
            {iconLoader(iconName, 14)}
          </ContentBadge>
        )}
        <Tooltip
          title={label}
          enableOnlyWithEllipsisPoints
        >
          <HeaderTitle
            style={{
              color: validatedColor,
            }}
          >
            {label}
          </HeaderTitle>
        </Tooltip>
      </ContainerTitle>
      {/* mobile-only (Header is hidden via CSS at ≥600px; desktop renders in PrivatePage > AvatarContainer) */}
      <NotificationsPopover />
      <Avatar />
    </Container>
  )
}
