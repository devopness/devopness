import React from 'react'

import Button from '@material-ui/core/Button'
import Grid from '@material-ui/core/Grid'
import type { ComponentMeta, ComponentStory } from '@storybook/react'
import { storiesOf } from '@storybook/react'
import styled from 'styled-components'

import { getColor } from '../../helpers/theme'
import Tooltip from './'

const TooltipGridCenter = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  margin-top: 100px;

  div {
    max-width: 400px;
  }
`

export default {
  title: 'Tooltip',
  component: Tooltip,
  argTypes: {
    enableOnlyWithEllipsisPoints: { control: 'boolean' },
    disableHover: { control: 'boolean' },
    placement: {
      control: 'radio',
      options: [
        'top-start',
        'top',
        'top-end',
        'left-start',
        'left',
        'left-end',
        'right-start',
        'right',
        'right-end',
        'bottom-start',
        'bottom',
        'bottom-end',
      ],
    },
  },
} as ComponentMeta<typeof Tooltip>

export const Default: ComponentStory<typeof Tooltip> = (props) => {
  return (
    <TooltipGridCenter>
      <Grid
        container
        justify="center"
        alignItems="flex-end"
      />
      <Grid item>
        <Tooltip {...props}>
          <Button>Tooltip button</Button>
        </Tooltip>
      </Grid>
    </TooltipGridCenter>
  )
}

Default.bind({})

Default.args = {
  title: 'Tooltip content',
  styles: {
    backgroundColor: '=#929292',
  },
  placement: 'bottom',
}

Default.parameters = {
  controls: {
    exclude: [
      'ref',
      'children',
      'enableOnlyWithEllipsisPoints',
    ],
  },
}

const Template: ComponentStory<typeof Tooltip> = ({ title }) => (
  <TooltipGridCenter>
    <Grid
      container
      justify="center"
    >
      <Grid item>
        <Tooltip
          title={title}
          placement="top-start"
        >
          <Button>top-start</Button>
        </Tooltip>
        <Tooltip
          title={title}
          placement="top"
        >
          <Button>top</Button>
        </Tooltip>
        <Tooltip
          title={title}
          placement="top-end"
        >
          <Button>top-end</Button>
        </Tooltip>
      </Grid>
    </Grid>
    <Grid
      container
      justify="center"
    >
      <Grid
        item
        xs={6}
      >
        <Tooltip
          title={title}
          placement="left-start"
        >
          <Button>left-start</Button>
        </Tooltip>
        <br />
        <Tooltip
          title={title}
          placement="left"
        >
          <Button>left</Button>
        </Tooltip>
        <br />
        <Tooltip
          title={title}
          placement="left-end"
        >
          <Button>left-end</Button>
        </Tooltip>
      </Grid>
      <Grid
        item
        container
        xs={6}
        alignItems="flex-end"
        direction="column"
      >
        <Grid item>
          <Tooltip
            title={title}
            placement="right-start"
          >
            <Button>right-start</Button>
          </Tooltip>
        </Grid>
        <Grid item>
          <Tooltip
            title={title}
            placement="right"
          >
            <Button>right</Button>
          </Tooltip>
        </Grid>
        <Grid item>
          <Tooltip
            title={title}
            placement="right-end"
          >
            <Button>right-end</Button>
          </Tooltip>
        </Grid>
      </Grid>
    </Grid>
    <Grid
      container
      justify="center"
    >
      <Grid item>
        <Tooltip
          title={title}
          placement="bottom-start"
        >
          <Button>bottom-start</Button>
        </Tooltip>
        <Tooltip
          title={title}
          placement="bottom"
        >
          <Button>bottom</Button>
        </Tooltip>
        <Tooltip
          title={title}
          placement="bottom-end"
        >
          <Button>bottom-end</Button>
        </Tooltip>
      </Grid>
    </Grid>
  </TooltipGridCenter>
)

export const Positions = Template.bind({})

Positions.args = {
  title:
    'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
}
Positions.parameters = {
  controls: {
    exclude: [
      'ref',
      'children',
      'enableOnlyWithEllipsisPoints',
    ],
  },
}

const CustomTooltipBoxList = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`

const CustomTooltipBoxItem = styled.span`
  width: 100%;
  color: ${getColor('white')};
  font-family: Roboto;
`

const tooltipHtml = (
  <CustomTooltipBoxList>
    <CustomTooltipBoxItem>Item 1</CustomTooltipBoxItem>
    <CustomTooltipBoxItem>Item 2</CustomTooltipBoxItem>
    <CustomTooltipBoxItem>Item 3</CustomTooltipBoxItem>
  </CustomTooltipBoxList>
)

const CustomTooltipCircleText = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;

  width: 24px;
  height: 24px;
  background-color: ${getColor('white')};
  border: 1px solid ${getColor('slate.300')};
  border-radius: 50%;
  cursor: pointer;
`

export const CustomTooltip = () => (
  <TooltipGridCenter>
    <div>
      <Tooltip
        placement="bottom"
        title={tooltipHtml}
        styles={{
          backgroundColor: 'red',
        }}
      >
        <CustomTooltipCircleText>3</CustomTooltipCircleText>
      </Tooltip>
    </div>
  </TooltipGridCenter>
)

CustomTooltip.parameters = {
  controls: {
    exclude: [
      'ref',
      'children',
      'enableOnlyWithEllipsisPoints',
    ],
  },
}
