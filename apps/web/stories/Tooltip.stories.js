import React from 'react'
import styled from 'styled-components'

import Grid from '@material-ui/core/Grid'
import Button from '@material-ui/core/Button'
import Tooltip from 'app/components/core/Tooltip'

import { withKnobs, text } from '@storybook/addon-knobs'

import { getColor } from 'app/helpers/theme'

export default {
  title: 'Tooltip',
  component: Tooltip,
  decorators: [withKnobs]
}

const GridCenter = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;

  div {
    max-width: 400px;
  }

  h2 {
    font-family: Arial, Helvetica, sans-serif;
    vertical-align: middle;
  }
`

export const Default = () => {
  const text = `Lorem Ipsum is simply dummy text of the printing and typesetting industry.`

  return (
    <GridCenter>
      <h2>Simple Tooltip</h2>
      <Tooltip title={text} onlyWithEllipsisPoints >
        {text}
      </Tooltip>
    </GridCenter>
  )
}

export const Positions = () => {
  return (
    <GridCenter>
      <h2>Tooltip Placement</h2>
      <Grid container justify='center'>
        <Grid item>
          <Tooltip title='top-start' placement='top-start'>
            <Button>top-start</Button>
          </Tooltip>
          <Tooltip title='top' placement='top'>
            <Button>top</Button>
          </Tooltip>
          <Tooltip title='top-end' placement='top-end'>
            <Button>top-end</Button>
          </Tooltip>
        </Grid>
      </Grid>
      <Grid container justify='center'>
        <Grid item xs={6}>
          <Tooltip title='left-start' placement='left-start'>
            <Button>left-start</Button>
          </Tooltip>
          <br />
          <Tooltip title='left' placement='left'>
            <Button>left</Button>
          </Tooltip>
          <br />
          <Tooltip title='left-end' placement='left-end'>
            <Button>left-end</Button>
          </Tooltip>
        </Grid>
        <Grid item container xs={6} alignItems='flex-end' direction='column'>
          <Grid item>
            <Tooltip title='right-start' placement='right-start'>
              <Button>right-start</Button>
            </Tooltip>
          </Grid>
          <Grid item>
            <Tooltip title='right' placement='right'>
              <Button>right</Button>
            </Tooltip>
          </Grid>
          <Grid item>
            <Tooltip title='right-end' placement='right-end'>
              <Button>right-end</Button>
            </Tooltip>
          </Grid>
        </Grid>
      </Grid>
      <Grid container justify='center'>
        <Grid item>
          <Tooltip title='bottom-start' placement='bottom-start'>
            <Button>bottom-start</Button>
          </Tooltip>
          <Tooltip title='bottom' placement='bottom'>
            <Button>bottom</Button>
          </Tooltip>
          <Tooltip title='bottom-end' placement='bottom-end'>
            <Button>bottom-end</Button>
          </Tooltip>
        </Grid>
      </Grid>
    </GridCenter>
  )
}

export const CustomTooltip = () => {
  const BoxList = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    align-items: center;
  `

  const BoxItem = styled.span`
    width: 100%;
    font-size: 11px;
    padding: 2px;
    color: ${getColor('white')};
    font-family: Roboto;
    letter-spacing: 0;
  `

  const tooltipHtml = <>
    <BoxList>
      <BoxItem>Item 1</BoxItem>
      <BoxItem>Item 2</BoxItem>
      <BoxItem>Item 3</BoxItem>
    </BoxList>
  </>

  const CircleText = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;

    width: 24px;
    height: 24px;
    background-color: ${getColor('white')};
    border: 1px solid ${getColor('stroke')};
    border-radius: 50%;
    cursor: pointer;
  `

  return (
    <GridCenter>
      <h2>Tooltip List items</h2>
      <Tooltip
        placement='bottom'
        title={tooltipHtml}
        styles={{
          backgroundColor: text('TooltipBackgroundColor', getColor('environment')),
          color: text('TooltipColor', getColor('white')),
        }}
      >
        <CircleText>3</CircleText>
      </Tooltip>
    </GridCenter>
  )
}
