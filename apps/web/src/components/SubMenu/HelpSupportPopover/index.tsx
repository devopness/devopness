import React from 'react'
import { IconButton, IconComponent as Icon, Tooltip } from '@devopness/ui-react'
import Popover from '@mui/material/Popover'

import NavigationLink from 'src/components/NavigationLink'

import {
  HelpHeader,
  HelpHeaderContent,
  HelpItem,
  HelpItemContent,
  HelpItemDescription,
  HelpItemExternalIcon,
  HelpItemIcon,
  HelpItemLink,
  HelpItemTitle,
  HelpPanel,
  HelpPopoverPaper,
  HelpSection,
  HelpSectionList,
  HelpSectionTitle,
  HelpSubtitle,
  HelpTitle,
} from './styled'

type HelpOption = {
  label: string
  url: string
  icon: React.ComponentProps<typeof Icon>['name']
  description: string
}

type HelpSection = {
  title: string
  items: HelpOption[]
}

type HelpSupportPopoverProps = {
  anchorEl: HTMLDivElement | null
  helpLink: string
  open: boolean
  onClose: () => void
}

function HelpSupportPopover({
  anchorEl,
  helpLink,
  open,
  onClose,
}: HelpSupportPopoverProps) {
  const helpSections: HelpSection[] = [
    {
      title: 'Resources',
      items: [
        {
          label: 'Documentation',
          url: helpLink,
          icon: 'description',
          description: 'Browse guides and product documentation.',
        },
        {
          label: 'Changelog',
          url: 'https://devopness.com/changelog',
          icon: 'pending',
          description: 'See product improvements and bug fixes.',
        },
      ],
    },
    {
      title: 'Support & community',
      items: [
        {
          label: 'GitHub Discussions',
          url: 'https://github.com/devopness/devopness/discussions',
          icon: 'github',
          description: 'Ask a question or share feedback with the team.',
        },
        {
          label: 'Discord Community',
          url:
            import.meta.env.VITE_DEVOPNESS_URL_COMMUNITY_DISCORD ??
            'https://discord.com/invite/5KphsWxHeJ',
          icon: 'discord',
          description:
            'Connect with the Devopness developers and other users around the world.',
        },
      ],
    },
  ]

  const renderHelpItem = (option: HelpOption) => (
    <HelpItemLink key={option.label}>
      <Tooltip
        placement="left"
        title={option.description}
      >
        <NavigationLink
          to={option.url}
          hideUnderline
          hideUnderlineOnHover
          isExternalUrl
          target="_blank"
          rel="noopener noreferrer"
          hideExternalUrlIcon
          style={{
            display: 'block',
            width: '100%',
            color: 'inherit',
          }}
        >
          <HelpItem>
            <HelpItemIcon>
              <Icon
                name={option.icon}
                size={20}
                aria-hidden="true"
              />
            </HelpItemIcon>
            <HelpItemContent>
              <HelpItemTitle>{option.label}</HelpItemTitle>
              <HelpItemDescription>{option.description}</HelpItemDescription>
            </HelpItemContent>
            <HelpItemExternalIcon>
              <Icon
                name="openInNewWindow"
                size={18}
                aria-hidden="true"
              />
            </HelpItemExternalIcon>
          </HelpItem>
        </NavigationLink>
      </Tooltip>
    </HelpItemLink>
  )

  return (
    <Popover
      anchorEl={anchorEl}
      onClose={onClose}
      open={open}
      disableAutoFocus
      anchorOrigin={{
        vertical: 'bottom',
        horizontal: 'right',
      }}
      transformOrigin={{
        vertical: 'top',
        horizontal: 'right',
      }}
      slotProps={{
        paper: {
          sx: {
            marginTop: '12px',
            backgroundColor: 'transparent',
            boxShadow: 'none',
            overflow: 'visible',
          },
        },
      }}
    >
      <HelpPopoverPaper>
        <HelpPanel>
          <HelpHeader>
            <HelpHeaderContent>
              <HelpTitle>Help &amp; Support</HelpTitle>
              <HelpSubtitle>
                Find answers, share feedback, or connect with the community.
              </HelpSubtitle>
            </HelpHeaderContent>
            <IconButton
              variant="ghost"
              name="close"
              size={18}
              aria-label="Close help panel"
              onClick={onClose}
            />
          </HelpHeader>

          {helpSections.map((section) => (
            <HelpSection key={section.title}>
              <HelpSectionTitle>{section.title}</HelpSectionTitle>
              <HelpSectionList>
                {section.items.map(renderHelpItem)}
              </HelpSectionList>
            </HelpSection>
          ))}
        </HelpPanel>
      </HelpPopoverPaper>
    </Popover>
  )
}

export type { HelpSupportPopoverProps }
export { HelpSupportPopover }
