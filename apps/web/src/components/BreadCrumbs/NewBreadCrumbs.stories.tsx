import React, { useState } from 'react'

import { storiesOf } from "@storybook/react";
import { withKnobs, button, text, boolean, radios } from '@storybook/addon-knobs'

import { getColor } from '../../app/helpers/theme';

import Container from '../Forms/Container'
import { DropdownOption } from '../Dropdown'
import BreadCrumbs, { Crumb } from '.';
import { action } from '@storybook/addon-actions';

export const Default = () => {
  const [projectOptions, setProjectOptions] = useState<DropdownOption[]>([
    {
      brokenSequence: false,
      label: 'All projects',
      onClick: action('Dropdown option clicked!')
    }
  ])

  const moduleOptions: DropdownOption[] = [
    {
      brokenSequence: false,
      label: 'Environments',
      icon: 'cubes',
      iconBgColor: getColor('environment'),
      onClick: action('Dropdown option clicked!')
    },
    {
      brokenSequence: false,
      label: 'Servers',
      icon: 'server',
      iconBgColor: getColor('server'),
      onClick: action('Dropdown option clicked!')
    },
    {
      brokenSequence: false,
      label: 'Applications',
      icon: 'devices',
      iconBgColor: getColor('applications'),
      onClick: action('Dropdown option clicked!')
    },
    {
      brokenSequence: false,
      label: 'Services',
      icon: 'fillGearFill',
      iconBgColor: getColor('service'),
      onClick: action('Dropdown option clicked!')
    },
    {
      brokenSequence: false,
      label: 'SSH Keys',
      icon: 'key',
      iconBgColor: getColor('sshKey'),
      onClick: action('Dropdown option clicked!')
    },
    {
      brokenSequence: false,
      label: 'Cron jobs',
      icon: 'alarmOn',
      iconBgColor: getColor('cronJob'),
      onClick: action('Dropdown option clicked!')
    },
    {
      brokenSequence: false,
      label: 'Daemons',
      icon: 'eye2Line',
      iconBgColor: getColor('daemon'),
      onClick: action('Dropdown option clicked!')
    },
    {
      brokenSequence: false,
      label: 'Network rules',
      icon: 'security',
      iconBgColor: getColor('network'),
      onClick: action('Dropdown option clicked!')
    },
    {
      brokenSequence: true,
      label: 'Project overview',
      onClick: action('Dropdown option clicked!')
    },
  ]

  const projects: Crumb = {
    label: 'Projects',
    onClick: action('Crumb clicked!'),
    list: projectOptions
  }

  const modules: Crumb = {
    label: 'Modules',
    onClick: action('Crumb clicked!'),
    list: moduleOptions
  }

  const addProject = (newProject: DropdownOption) => {
    setProjectOptions(projects => ([newProject, ...projects]))
  }

  const removeProject = () => {
    if (projectOptions.length > 1) {
      const newProjects = projectOptions
      newProjects.shift()
      setProjectOptions(newProjects)
    }
  }

  button('Project - Remove last option', removeProject)
  button('Project - Add new option', () => addProject(newProject))

  let projectName = text('Project Name', 'Project 1')
  let brokenSequence = boolean('Broken sequence', false)

  let avatarDefault = 'default'
  let optionsSize = {
    'Default': 'default',
    'Avatar icon': 'icon',
    'Avatar card': 'badge'
  }
  let avatar = radios('Avatar', optionsSize, avatarDefault)

  let isAvatar = (avatar !== 'default') && ((avatar === 'icon') || (avatar === 'badge'))

  let iconList = {
    'Icon 01': 'key',
    'Icon 02': 'server'
  }
  let iconSelected = (avatar === 'icon') ? radios('Icons', iconList, 'key') : undefined

  let bgColor = isAvatar ? text('Background', '#0496F5') : undefined

  let newProject = {
    label: projectName,
    onClick: action('clicked'),
    brokenSequence,
    badge: avatar === 'badge',
    badgeBgColor: bgColor,
    icon: iconSelected,
    iconBgColor: bgColor
  }

  let primaryColor = text('Primary color', '#dfe6ff')
  let secondaryColor = text('Secondary color', '#FFF')

  return (
    <Container>
      <BreadCrumbs
        crumbs={[projects, modules]}
        primaryColor={primaryColor}
        secondaryColor={secondaryColor}
      />
    </Container>
  )
}

storiesOf("NewBreadCrumbs", module)
  .addDecorator(withKnobs)
  .add("Default", () => <Default />)
