import React, { useState } from 'react'
import styled from 'styled-components'

import { storiesOf } from "@storybook/react";
import { withKnobs, text, button, select, boolean, radios } from '@storybook/addon-knobs'
import { action } from '@storybook/addon-actions'

import { getColor, getFont } from '../../app/helpers/theme'
import { iconList } from '../../app/helpers/iconLoader'

import { MenuProps, SubMenuButtonProps, SubMenuButtonType } from '../../app/hooks/submenu'
import Button, { ButtonType } from '../../components/Button'

import SubMenu from '../SubMenu'

const Wrapper = styled.div`
  max-width: 100%;
  max-height: 100%;
`

const WrapperContent = styled.div`
  margin-top: 140px;
  display: flex;
  align-items: center;
  font-family: ${getFont('robotoMontserrat')};
`

const Default = () => {
  const [newButton, setNewButton] = useState<SubMenuButtonProps[]>([
    {
      type: SubMenuButtonType.Link,
      label: 'REMOVE',
      color: '#9198A5',
      icon: 'delete',
      buttonType: ButtonType.OutlinedAuxiliary
    },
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
  ])

  const menu: MenuProps = {
    titles: [],
    buttons: []
  }

  menu.titles = [text('Title', 'Last Deployments')]
  menu.buttons = newButton

  const label = text('Label Button', 'Default')

  const buttonTypeDefault = undefined

  const optionsTypeSize: Record<string, ButtonType | undefined> = {
    'Default': undefined,
    'Outlined Secondary': ButtonType.OutlinedSecondary,
    'Outlined Auxiliary': ButtonType.OutlinedAuxiliary,
    'Border Less': ButtonType.Borderless,
  }

  const buttonType = radios('Type Button', optionsTypeSize, buttonTypeDefault)

  const iconsSelect = iconList.map((icon) => ({ label: icon.accessor, value: icon.accessor }))

  const [iconDefault] = iconsSelect
  const iconSelected = select<any>('Icons', iconsSelect, iconDefault.value)

  const customizeNewButton = boolean('Custom button', false)
  const newButtonColor = customizeNewButton ? text('Color Button', getColor('white')) : undefined
  const newButtonBackgroundColor = customizeNewButton ? text('Background color', getColor('primary')) : undefined
  const newButtonBorderColor = customizeNewButton ? text('Border color', getColor('primary')) : undefined

  const newCustomButton: SubMenuButtonProps = {
    onClick: () => action('clicked'),
    color: newButtonColor,
    backgroundColor: newButtonBackgroundColor,
    borderColor: newButtonBorderColor,
    label: label,
    buttonType: buttonType,
    icon: iconSelected.value,
    type: SubMenuButtonType.Link
  }

  const addButton = (button: SubMenuButtonProps) => {
    setNewButton((buttons) => ([...buttons, button]))
  }

  const removeButton = () => {
    const menuButtons = menu.buttons || []

    const newListButtons = menuButtons.filter((_, index) => (index < (menuButtons.length - 1)))

    setNewButton(newListButtons)
  }

  button('Add Button', () => {
    addButton(newCustomButton)
  })
  button('Remove Button', () => {
    removeButton()
  })

  return (
    <Wrapper>
      <SubMenu menu={menu} storybook />
      <WrapperContent>
        <strong>Button preview: </strong>
        <Button
          type='button'
          typeSize={'medium'}
          onClick={() => { }}
          buttonType={buttonType}
          color={newCustomButton.color}
          backgroundColor={newCustomButton.backgroundColor}
          borderColor={newCustomButton.borderColor}
          icon={newCustomButton.icon}
        >
          {label}
        </Button>
      </WrapperContent>
    </Wrapper>
  )
}

storiesOf("SubMenu", module)
    .addDecorator(withKnobs)
    .add("Default",
        () => <Default />
    )
