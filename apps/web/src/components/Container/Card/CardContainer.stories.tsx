import React from 'react'

import { Meta, Story } from '@storybook/react'

import ContainerCard, { CardContainerProps } from '.'
import Card from 'src/components/Card'

export default {
  title: 'Card',
  component: ContainerCard,
  argTypes: {
    amount: { control: 'number' },
  },
} as Meta

interface TemplateArgs extends CardContainerProps {
  amount: number
}

const Template: Story<TemplateArgs> = ({ amount }) => {
  return (
    <ContainerCard>
      {[...Array(amount)].map(() => (
        <Card
          onClickView={() => {}}
          onClickAction={() => {}}
          actionButton="edit"
          showIndicator
          indicator={3}
          hideSubtitle={false}
          avatarWrapperBackgroundColor="#FFC03B"
          showActionButton
          showViewButton
          title="Example Network Rules"
          subtitle="Updated July 15, 2020"
        />
      ))}
    </ContainerCard>
  )
}

export const Container = Template.bind({})

Container.args = {
  amount: 5,
}
