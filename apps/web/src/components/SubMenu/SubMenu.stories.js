import React, { useState } from 'react'
import { Provider } from 'react-redux'
import styled from 'styled-components'

import { withKnobs, text, button, select, boolean, radios } from '@storybook/addon-knobs'
import { action } from '@storybook/addon-actions'

import { getColor, getFont } from 'app/helpers/theme'
import { generateStore } from 'app/redux/store'
import { iconList } from 'app/helpers/iconLoader'
import Button from '../../components/Buttons'

import SubMenu from '.'

export default {
  title: 'SubMenu',
  component: SubMenu,
  decorators: [withKnobs],
}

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

export const Default = () => {
  const [newButton, setNewButton] = useState([
    {
      color: '#9198A5',
      icon: 'delete',
      label: 'REMOVE',
      typeButton: 'outlinedAuxiliary',
    },
    {
      color: '#9198A5',
      icon: 'editLine',
      label: 'EDIT',
      typeButton: 'outlinedAuxiliary',
    },
    {
      onClick: () => {},
      icon: 'lockHttps',
      label: 'SSL',
      typeButton: 'outlinedAuxiliary'
    },
    {
      onClick: () => {},
      label: 'ENVIRONMENTS VARIABLES',
      typeButton: 'outlinedSecondary',
    },
    {
      onClick: () => {},
      label: 'DEPLOYMENTS'
    },
  ])
  const store = generateStore()

  const menu = {
    titles: [],
    buttons: []
  }

  menu.titles = [text('Title', 'Last Deployments')]

  const label = text('Label Button', 'Default')

  const typeButtonDefault = ''
  const optionsTypeSize = {
    'Default': '',
    'Outlined Secondary': 'outlinedSecondary',
    'Outlined Auxiliary': 'outlinedAuxiliary',
    'Border Less': 'borderless',
  }

  const typeButton = radios('Type Button', optionsTypeSize, typeButtonDefault)

  const iconsSelect = [
    { label: 'none', value: '' },
    ...iconList.map(({ icon }) => ({ label: icon, value: icon }))
  ]

  const [iconSelectedDefault] = iconsSelect
  const iconSelected = select('Icons', iconsSelect, iconSelectedDefault.value)

  const customButton = boolean('Custom button', false)

  const color = customButton && text('Color Button', getColor('white'))
  const backgroundColor = customButton && text('Background color', getColor('primary'))
  const borderColor = customButton && text('Border color', getColor('primary'))

  const newButtonData = {
    onClick: () => action('clicked'),
    color: color,
    backgroundColor: backgroundColor,
    borderColor: borderColor,
    label: label,
    typeButton: typeButton,
    icon: iconSelected.value,
  }

  const addButton = (button) => {
    setNewButton([...newButton, button])
  }

  const removeButton = () => {
    setNewButton(menu.buttons.filter((_, index) => (index < (menu.buttons.length - 1))))
  }

  menu.buttons = newButton

  button('Add Button', () => addButton(newButtonData))
  button('Remove Button', () => removeButton())

  return (<>
    <Provider store={store}>
      <Wrapper>
        <SubMenu menu={menu} storybook />
        <WrapperContent>
          <strong>Button preview: </strong>
          <Button
            typeSize={'medium'}

            onClick={() => {}}
            typeButton={typeButton}
            color={color}
            backgroundColor={backgroundColor}
            borderColor={borderColor}
            label
            icon={newButtonData.icon}
          >
            {label}
          </Button>
        </WrapperContent>
      </Wrapper>
    </Provider>
  </>)
}
