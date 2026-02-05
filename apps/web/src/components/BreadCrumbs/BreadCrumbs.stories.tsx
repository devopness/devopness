import React from 'react'
import type { DropdownOption } from '@devopness/ui-react'
import type { ComponentMeta, ComponentStory } from '@storybook/react-vite'

import type { BreadCrumbOption } from '.'
import BreadCrumbs from '.'
import { getColor } from '../../helpers/theme'
import { ImageThemes } from './CrumbImage'

const moduleOptions: DropdownOption[] = [
  {
    brokenSequence: false,
    label: 'Environments',
    badge: {
      icon: true,
      name: 'cubes',
      backgroundColor: getColor('orange.600'),
    },
    onClick: () => {},
  },
  {
    brokenSequence: false,
    label: 'Servers',
    badge: {
      icon: true,
      name: 'server',
      backgroundColor: getColor('blue.500'),
    },
    onClick: () => {},
  },
  {
    brokenSequence: false,
    label: 'Applications',
    badge: {
      icon: true,
      name: 'devices',
      backgroundColor: getColor('purple.800'),
    },
    onClick: () => {},
  },
  {
    brokenSequence: false,
    label: 'Services',
    badge: {
      icon: true,
      name: 'gear',
      backgroundColor: getColor('brown.400'),
    },
    onClick: () => {},
  },
  {
    brokenSequence: false,
    label: 'SSH Keys',
    badge: {
      icon: true,
      name: 'key',
      backgroundColor: getColor('red.400'),
    },
    onClick: () => {},
  },
  {
    brokenSequence: false,
    label: 'Cron jobs',
    badge: {
      icon: true,
      name: 'alarm',
      backgroundColor: getColor('amber.800'),
    },
    onClick: () => {},
  },
  {
    brokenSequence: false,
    label: 'Daemons',
    badge: {
      icon: true,
      name: 'eyeOutline',
      backgroundColor: getColor('cyan.800'),
    },
    onClick: () => {},
  },
  {
    brokenSequence: false,
    label: 'Network rules',
    badge: {
      icon: true,
      name: 'security',
      backgroundColor: getColor('orange.500'),
    },
    onClick: () => {},
  },
  {
    brokenSequence: true,
    label: 'Project overview',
    onClick: () => {},
  },
]

const modules: BreadCrumbOption = {
  label: 'Modules',
  onClick: () => {},
  list: moduleOptions,
}

const newCrumb: BreadCrumbOption = {
  label: 'Crumb 01',
  onClick: () => {},
  list: [],
}

export default {
  title: 'BreadCrumbs',
  component: BreadCrumbs,
  argTypes: {
    backgroundColor: {
      control: 'color',
    },
    isLoading: {
      control: 'boolean',
    },
    optionsSize: {
      control: 'select',
      options: [
        'Default',
        'Avatar icon',
        'Avatar card',
      ],
    },
  },
} as ComponentMeta<typeof BreadCrumbs>

const Template: ComponentStory<typeof BreadCrumbs> = (args) => (
  <BreadCrumbs {...args} />
)

export const Default = Template.bind({})

Default.args = {
  navigateCrumbs: [
    newCrumb,
    modules,
  ],
  backgroundColor: '#FFF',
  animationHideAndResizeImage: false,
  theme: ImageThemes.Purple,
  isLoading: false,
  imageOnClick: () => {},
}
