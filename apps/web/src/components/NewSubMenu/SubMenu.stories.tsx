import React, { useState } from 'react'
import styled from 'styled-components'

import { storiesOf } from "@storybook/react";
import { boolean, button, radios, text, withKnobs } from '@storybook/addon-knobs'

import SubMenu from './'
import { NavigateOptionProps } from './Navigate'
import { DropdownOption } from '../Dropdown';
import { ButtonType } from '../Button'

import { SubMenuButtonType } from '../../app/hooks/submenu'

import { action } from '@storybook/addon-actions';

const Wrapper = styled.div``

const Buttons = () => {
  const buttons = [
    {
      type: SubMenuButtonType.Link,
      label: 'EDIT',
      color: '#9198A5',
      icon: 'edit',
      buttonType: ButtonType.OutlinedAuxiliary,
    },
    {
      type: SubMenuButtonType.Link,
      label: 'SSL',
      icon: 'lock',
      buttonType: ButtonType.OutlinedAuxiliary
    },
    {
      type: SubMenuButtonType.Link,
      label: 'ENVIRONMENTS VARIABLES',
      buttonType: ButtonType.OutlinedSecondary
    },
    {
      type: SubMenuButtonType.Link,
      label: 'DEPLOYMENTS'
    }
  ]

  return (
    <Wrapper>
      <SubMenu navigateButtons={buttons} />
    </Wrapper>
  )
}

const SubBreadcrumb = () => {
  const [applicationOptions, setApplicationOptions] = useState<DropdownOption[]>([
    { brokenSequence: false, label: 'Devopness Web App' },
    { brokenSequence: true, label: 'Devopness Backend' },
    { brokenSequence: false, label: 'All Projects' }
  ])
  const [actionOptions, setActionOptions] = useState<DropdownOption[]>([
    { brokenSequence: false, label: 'Pipeline' },
    { brokenSequence: false, label: 'Variables' },
    { brokenSequence: false, label: 'SSL' },
    { brokenSequence: false, label: 'Deployments' },
    { brokenSequence: true, label: 'Deploy' },
    { brokenSequence: false, label: 'All Modules' }
  ])

  const navigateOptions: NavigateOptionProps[] = [
    { label: 'Devopness Web App', list: applicationOptions },
    { label: 'Variables', list: actionOptions },
    { label: 'USER_DATABASE', list: [] },
  ]

  const addApplicationOption = (newApplication: DropdownOption) => {
    setApplicationOptions(applicationOptions => ([newApplication, ...applicationOptions]))
  }

  const removeApplicationOption = () => {
    if (applicationOptions.length > 1) {
      const newListApplications = applicationOptions
      newListApplications.shift()
      setApplicationOptions(newListApplications)
    }
  }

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

  let bgColor = isAvatar ? text('Background', '#0297f5') : undefined

  let applicationName = text('Application Name', 'Application 1')

  let newApplication = {
    label: applicationName,
    onClick: action('clicked'),
    brokenSequence,
    badge: avatar === 'badge',
    badgeBgColor: bgColor,
    icon: iconSelected,
    iconBgColor: bgColor
  }

  button('Application - Remove last option', removeApplicationOption)
  button('Application - Add new option', () => addApplicationOption(newApplication))

  let actionName = text('Action Name', 'Action 1')

  const addActionOption = (newApplication: DropdownOption) => {
    setActionOptions(applicationOptions => ([newApplication, ...applicationOptions]))
  }

  const removeActionOption = () => {
    if (applicationOptions.length > 1) {
      const newListApplications = applicationOptions
      newListApplications.shift()
      setActionOptions(newListApplications)
    }
  }

  let newAction = {
    label: actionName,
    onClick: action('clicked'),
    brokenSequence,
    badge: avatar === 'badge',
    badgeBgColor: bgColor,
    icon: iconSelected,
    iconBgColor: bgColor
  }

  button('Action - Remove last option', removeActionOption)
  button('Action - Add new option', () => addActionOption(newAction))
  return (
    <Wrapper>
      <SubMenu navigateOptions={navigateOptions} />
    </Wrapper>
  )
}

storiesOf("NewSubMenu", module)
  .addDecorator(withKnobs)
  .add("Buttons", () => <Buttons />)
  .add("SubBreadcrumb", () => <SubBreadcrumb />)
