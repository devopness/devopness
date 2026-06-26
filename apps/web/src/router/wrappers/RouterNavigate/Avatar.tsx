import { createContext, forwardRef, memo, useContext, useMemo } from 'react'
import type { DropdownOption } from '@devopness/ui-react'
import { Dropdown, Tooltip } from '@devopness/ui-react'
import { useNavigate } from '@tanstack/react-router'
import { useAuth } from 'src/services/clerk/auth'
import { useUser } from 'src/services/hooks/user/user'

import {
  AvatarTrigger,
  ContentAvatar,
  InitialLetter,
  NavbarUserName,
  UserAvatar,
  UserBlock,
  UserBlockDivider,
  UserEmail,
  UserInfo,
  UserName,
} from './styled'

type AvatarUserContextValue = {
  username: string | undefined
  userName: string
  userEmail: string
  initial: string
}

const AvatarUserContext = createContext<AvatarUserContextValue>({
  username: undefined,
  userName: '',
  userEmail: '',
  initial: '',
})

const PopoverPaperWithUserHeader = forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(function PopoverPaperWithUserHeader({ children, ...props }, ref) {
  const { username, userEmail, initial } = useContext(AvatarUserContext)

  return (
    <div
      ref={ref}
      {...props}
    >
      <UserBlock>
        <UserAvatar aria-hidden="true">{initial}</UserAvatar>
        <UserInfo>
          {username && <UserName title={username}>{username}</UserName>}
          <UserEmail title={userEmail}>{userEmail}</UserEmail>
        </UserInfo>
      </UserBlock>
      <UserBlockDivider />
      {children}
    </div>
  )
})

function Avatar() {
  const { logout } = useAuth()
  const navigate = useNavigate()
  const { user: devopnessUser } = useUser()

  const userEmail = devopnessUser?.email ?? ''
  const username = devopnessUser?.name ?? undefined
  const userName = username ?? userEmail

  const contextValue = useMemo<AvatarUserContextValue>(
    () => ({
      username,
      userName,
      userEmail,
      initial: userName ? userName[0].toUpperCase() : '',
    }),
    [
      username,
      userName,
      userEmail,
    ]
  )

  const options: DropdownOption[] = [
    {
      badge: {
        icon: true,
        name: 'teamOutline',
        color: 'black',
      },
      label: 'Teams Invitations',
      onClick: () => navigate({ to: '/profile/teams/invitations' }),
      url: '/profile/teams/invitations',
      linkProps: {
        hideExternalUrlIcon: true,
        color: 'black',
        target: '_self' as const,
      },
    },
    {
      badge: {
        icon: true,
        name: 'currencyCircle',
        color: 'black',
      },
      label: 'Billing & Plans',
      onClick: () => navigate({ to: '/profile/billing' }),
      url: '/profile/billing',
      linkProps: {
        hideExternalUrlIcon: true,
        color: 'black',
        target: '_self' as const,
      },
    },
    {
      badge: {
        icon: true,
        name: 'key',
        color: 'black',
      },
      label: 'Personal Access Tokens',
      onClick: () => navigate({ to: '/profile/personal-access-tokens' }),
      url: '/profile/personal-access-tokens',
      linkProps: {
        hideExternalUrlIcon: true,
        color: 'black',
        target: '_self' as const,
      },
    },
    {
      badge: {
        icon: true,
        name: 'discord',
        color: 'black',
      },
      label: 'Join our Discord',
      url: import.meta.env.VITE_DEVOPNESS_URL_COMMUNITY_DISCORD,
      linkProps: {
        color: 'black',
        style: {
          display: 'flex',
        },
      },
    },
    {
      badge: {
        icon: true,
        name: 'logout',
        color: 'black',
      },
      label: 'Sign out',
      onClick: async () => await logout(),
      linkProps: {
        hideExternalUrlIcon: true,
        color: 'black',
      },
    },
  ]

  return (
    <AvatarUserContext.Provider value={contextValue}>
      <Dropdown
        id="avatar-dropdown"
        popoverProps={{
          slotProps: {
            paper: {
              component: PopoverPaperWithUserHeader,
              style: {
                marginTop: '10px',
                backgroundColor: '#FFF',
                minWidth: '200px',
                borderRadius: '8px',
                boxShadow: '0 0 30px 0px rgba(0,0,0,0.15)',
              },
            },
          },
        }}
        options={options}
        anchorType="content"
        content={
          <Tooltip title={userEmail}>
            <AvatarTrigger>
              <ContentAvatar id="avatar">
                <InitialLetter>{contextValue.initial}</InitialLetter>
              </ContentAvatar>
              {userName && <NavbarUserName>{userName}</NavbarUserName>}
            </AvatarTrigger>
          </Tooltip>
        }
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
      />
    </AvatarUserContext.Provider>
  )
}

export default memo(Avatar)
