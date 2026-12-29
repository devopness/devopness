import React from 'react'
import { IconButton, IconComponent as Icon } from '@devopness/ui-react'
import Popover from '@mui/material/Popover'

import NavigationLink from 'src/components/NavigationLink'

import {
  HelpHeader,
  HelpHeaderContent,
  HelpItem,
  HelpItemContent,
  HelpItemDescription,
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

type HelpSectionData = {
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
  const helpSections: HelpSectionData[] = [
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
          icon: 'group',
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
              color="gray.800"
              name={option.icon}
              size={20}
              aria-hidden="true"
            />
          </HelpItemIcon>
          <HelpItemContent>
            <HelpItemTitle>{option.label}</HelpItemTitle>
            <HelpItemDescription>{option.description}</HelpItemDescription>
          </HelpItemContent>
          <Icon
            name="openInNewWindow"
            size={18}
            color="gray.800"
            aria-hidden="true"
          />
        </HelpItem>
      </NavigationLink>
    </HelpItemLink>
  )

  return (
    <Popover
      anchorEl={anchorEl}
      onClose={onClose}
      open={open}
      aria-label="Help & Support"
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
            maxHeight: 'none',
            maxWidth: 'none',
            overflow: 'visible',
          },
        },
      }}
    >
      {/* Let the inner card control its own frame and scroll area. */}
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
              color="gray.800"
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
