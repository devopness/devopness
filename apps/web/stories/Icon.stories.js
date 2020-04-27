import React from 'react'
import { withKnobs, text } from '@storybook/addon-knobs'
import styled from 'styled-components'

import Icon from '../src/app/components/core/Icon'

export default {
  title: 'Icon',
  component: Icon,
  decorators: [withKnobs],
}

const Grid = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;

  >* {
    padding: 0 5px;
  }
`

const Info = styled.div`
  width: 100%;
  font-size: 18px;
  text-align: center;
  font-weight: 600;
  font-family: 'Montserrat', sans-serif;
  padding: 20px 0;

  a {
    color: dodgerblue;
    text-decoration: none;
  }
`

export const Default = () => (
  <Grid>
    <Info>New Icon component takes a "name" property and it can also take a "size" and "color" property.</Info>
    <Icon size={1} color={text('color', 'black')} name={text('name', 'leaf')} />
    <Icon size={2} color={text('color', 'black')} name={text('name', 'leaf')} />
    <Icon size={3} color={text('color', 'black')} name={text('name', 'leaf')} />
    <Icon size={4} color={text('color', 'black')} name={text('name', 'leaf')} />
    <Icon size={5} color={text('color', 'black')} name={text('name', 'leaf')} />
    <Icon size={6} color={text('color', 'black')} name={text('name', 'leaf')} />
    <Info><a href='https://fontawesome.com/icons?d=gallery&s=solid&m=free' target='_blank'>See Icon Gallery</a></Info>
  </Grid>
)

export const Brand = () => (
  <Grid>
    <Info>With the property "brand" sent, it can use icons of brands.</Info>
    <Icon brand size={1} color={text('color', 'black')} name={text('Brand Name', 'github')} />
    <Icon brand size={2} color={text('color', 'black')} name={text('Brand Name', 'github')} />
    <Icon brand size={3} color={text('color', 'black')} name={text('Brand Name', 'github')} />
    <Icon brand size={4} color={text('color', 'black')} name={text('Brand Name', 'github')} />
    <Icon brand size={5} color={text('color', 'black')} name={text('Brand Name', 'github')} />
    <Icon brand size={6} color={text('color', 'black')} name={text('Brand Name', 'github')} />
    <Info><a href='https://fontawesome.com/icons?d=gallery&s=brands' target='_blank'>See Brand Icon Gallery</a></Info>
  </Grid>
)
